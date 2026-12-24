import { chart, demo, find, html, svg } from '../../../src/scripts/vibes/kit';
import songs from './songs.json';

type Song = (typeof songs)[number];

const [CHORDS, BASS, LEAD, KICK, SNARE] = [0, 1, 2, 3, 4];
/** Nobody plays exactly on time, so the first notes of a part can come a little before it. */
const EARLY = 0.1;
const COLORS = ['var(--one)', 'var(--ink)', 'var(--two)'];

/** Three oscillators and some noise. It plays from a beat of the song until `stop`. */
class Player {
  private context?: AudioContext;
  private output?: GainNode;
  private noise?: AudioBuffer;
  private timer = 0;
  /** Counts the starts and stops. */
  private run = 0;
  private started = 0;
  private from = 0;
  private song?: Song;

  get beat(): number | null {
    if (!this.context || !this.song || !this.output) {
      return null;
    }

    return this.from + (Math.max(0, this.context.currentTime - this.started) * this.song.bpm) / 60;
  }

  /** False when something else was pressed before the sound could start. */
  async start(song: Song, from: number, ended: () => void): Promise<boolean> {
    this.stop();
    const { run } = this;
    this.context ??= new AudioContext();
    const { context } = this;
    // Without a sound card this promise can wait forever.
    await Promise.race([context.resume(), new Promise((_, reject) => window.setTimeout(() => reject(new Error('No sound')), 3000))]);

    if (run !== this.run) {
      return false;
    }

    this.noise ??= this.makeNoise(context);
    const output = context.createGain();
    output.gain.value = 0.5;
    output.connect(context.destination);
    this.output = output;
    this.song = song;
    this.from = from;
    this.started = context.currentTime + 0.15;

    const notes = song.notes.filter(([beat = 0]) => beat >= from - EARLY);
    let next = 0;
    const schedule = () => {
      const soon = (this.beat ?? 0) + song.bpm / 60;

      while (next < notes.length && notes[next]![0]! < soon) {
        this.play(notes[next]!, output);
        next += 1;
      }

      if (next === notes.length && (this.beat ?? 0) > notes.at(-1)![0]! + 4) {
        this.stop();
        ended();
      }
    };

    schedule();
    this.timer = window.setInterval(schedule, 200);

    return true;
  }

  stop(): void {
    this.run += 1;
    window.clearInterval(this.timer);
    this.output?.disconnect();
    this.output = undefined;
  }

  private makeNoise(context: AudioContext): AudioBuffer {
    const buffer = context.createBuffer(1, context.sampleRate / 4, context.sampleRate);
    const samples = buffer.getChannelData(0);

    for (let index = 0; index < samples.length; index += 1) {
      samples[index] = Math.random() * 2 - 1;
    }

    return buffer;
  }

  private play([beat = 0, length = 1, part = 0, velocity = 0.5, ...pitches]: number[], output: GainNode): void {
    const context = this.context!;
    const second = 60 / this.song!.bpm;
    const at = this.started + (beat - this.from) * second;

    if (part >= KICK) {
      const gain = context.createGain();
      gain.connect(output);

      if (part === KICK) {
        const drum = context.createOscillator();
        drum.frequency.setValueAtTime(110, at);
        drum.frequency.exponentialRampToValueAtTime(42, at + 0.12);
        gain.gain.setValueAtTime(velocity * 0.7, at);
        gain.gain.exponentialRampToValueAtTime(0.001, at + 0.2);
        drum.connect(gain);
        drum.start(at);
        drum.stop(at + 0.22);

        return;
      }

      const hiss = context.createBufferSource();
      const filter = context.createBiquadFilter();
      const tail = part === SNARE ? 0.12 : 0.04;
      hiss.buffer = this.noise!;
      filter.type = 'highpass';
      filter.frequency.value = part === SNARE ? 1400 : 7000;
      gain.gain.setValueAtTime(velocity * (part === SNARE ? 0.16 : 0.07), at);
      gain.gain.exponentialRampToValueAtTime(0.001, at + tail);
      hiss.connect(filter).connect(gain);
      hiss.start(at);
      hiss.stop(at + tail);

      return;
    }

    const loudness = [0.05, 0.22, 0.15][part]! * (0.4 + velocity);
    const end = at + Math.max(0.12, length * second);

    for (const pitch of pitches) {
      const voice = context.createOscillator();
      const gain = context.createGain();
      voice.type = part === BASS ? 'sine' : 'triangle';
      voice.frequency.value = 440 * 2 ** ((pitch - 69) / 12);
      gain.gain.setValueAtTime(0, at);
      gain.gain.linearRampToValueAtTime(loudness, at + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, end + 0.25);
      voice.connect(gain).connect(output);
      voice.start(at);
      voice.stop(end + 0.27);
    }
  }
}

demo('#demo-song', (root) => {
  const holder = find(root, '.demo-chart');
  const play = find<HTMLButtonElement>(root, '[data-play]');
  const player = new Player();
  let song = songs[0]!;
  let section = 1;
  let playing = false;
  let sections: HTMLButtonElement[] = [];

  const choices = songs.map((candidate) => {
    const button = html('button', '', `“${candidate.seed}”`);
    button.type = 'button';
    button.addEventListener('click', () => {
      stop();
      choose(candidate);
    });

    return button;
  });
  find(root, '[data-songs]').append(...choices);

  const redraw = chart(holder, 210, { left: 0, right: 0, top: 10, bottom: 10 }, (plot, box) => {
    const [, start = 0, beats = 1] = song.sections[section] as [string, number, number];
    const pitches = song.notes.flatMap(([, , part = 0, , ...notes]) => (part <= LEAD ? notes : []));
    const low = Math.min(...pitches);
    const high = Math.max(...pitches);
    const x = (beat: number) => box.left + ((beat - start) / beats) * (box.right - box.left);
    const step = (box.bottom - box.top) / (high - low + 1);

    for (let bar = 0; bar <= beats; bar += 4) {
      plot.append(svg('line', { x1: x(start + bar), x2: x(start + bar), y1: 0, y2: box.height, stroke: 'var(--rule)' }));
    }

    for (const part of [CHORDS, BASS, LEAD]) {
      for (const [beat = 0, length = 0, own, , ...notes] of song.notes) {
        if (own !== part || beat < start - EARLY || beat >= start + beats - EARLY) {
          continue;
        }

        for (const pitch of notes) {
          const left = Math.max(0, x(beat));
          plot.append(
            svg('rect', {
              x: left,
              y: box.bottom - (pitch - low + 1) * step,
              width: Math.max(3, Math.min(box.right, x(beat + length)) - left - 1),
              height: Math.max(3, step - 0.5),
              rx: 1.5,
              fill: COLORS[part]!,
              opacity: part === CHORDS ? 0.5 : 1,
            }),
          );
        }
      }
    }

    plot.append(svg('line', { class: 'head', y1: 0, y2: box.height, stroke: 'var(--two)', 'stroke-width': 2, visibility: 'hidden' }));
  });

  const parts = find(root, '.sections');
  let frame = 0;

  function choose(next: Song): void {
    song = next;
    section = 1;
    choices.forEach((button, index) => button.setAttribute('aria-pressed', String(songs[index] === song)));
    find(root, '[data-title]').textContent = song.title;
    find(root, '[data-about]').textContent = `${song.style}, ${song.key}, ${song.bpm} beats per minute`;
    sections = song.sections.map(([name, , beats], index) => {
      const button = html('button', '', String(name));
      button.type = 'button';
      button.style.flexGrow = String(beats);
      button.setAttribute('aria-label', `${name}, part ${index + 1} of ${song.sections.length}`);
      button.addEventListener('click', () => {
        section = index;
        show();

        if (playing) {
          void begin();
        }
      });

      return button;
    });
    parts.replaceChildren(...sections);
    show();
  }

  function show(): void {
    sections.forEach((button, index) => button.setAttribute('aria-pressed', String(index === section)));
    const [name] = song.sections[section]!;
    const twins = song.sections.filter(([other]) => other === name).length;
    find(root, '[data-same]').textContent =
      twins > 1 ? `“${name}” comes ${twins} times in this song, with the same tune. Press the others to compare.` : `“${name}” comes only once in this song.`;
    redraw();
  }

  async function begin(): Promise<void> {
    playing = true;
    play.textContent = 'Stop';
    find(root, '[data-problem]').textContent = '';

    try {
      if (await player.start(song, Number(song.sections[section]![1]), stop)) {
        cancelAnimationFrame(frame);
        follow();
      }
    } catch {
      if (!playing) {
        return;
      }

      stop();
      find(root, '[data-problem]').textContent = 'Your browser could not start the sound.';
    }
  }

  function stop(): void {
    playing = false;
    cancelAnimationFrame(frame);
    play.textContent = 'Play';
    player.stop();
    holder.querySelector('.head')?.setAttribute('visibility', 'hidden');
  }

  function follow(): void {
    const beat = player.beat ?? 0;
    const now = song.sections.findLastIndex(([, start]) => Number(start) <= beat);

    if (now !== section && now >= 0) {
      section = now;
      show();
    }

    const [, start, beats] = song.sections[section] as [string, number, number];
    const head = holder.querySelector('.head');
    const place = Math.max(0, (beat - start) / beats) * holder.clientWidth;
    head?.setAttribute('x1', String(place));
    head?.setAttribute('x2', String(place));
    head?.setAttribute('visibility', 'visible');
    frame = requestAnimationFrame(follow);
  }

  play.addEventListener('click', () => {
    if (playing) {
      stop();

      return;
    }

    void begin();
  });

  choose(song);
});
