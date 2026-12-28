import { selectAll, setProperty } from 'astro-expressive-code/hast';

/** Names the copy button of each code block, so PagePatrol counts how often it is used. */
export function countCopies() {
  return {
    name: 'Count copies',
    hooks: {
      postprocessRenderedBlock: ({ renderData }) => {
        for (const button of selectAll('.copy button', renderData.blockAst)) {
          setProperty(button, 'data-pagepatrol-click', 'Copy code');
        }
      },
    },
  };
}
