import { spot, card } from '../atoms/Card';

const ProjectCard = ({ name, text, stack, url }) => {
  const C = url ? 'a' : 'article';
  return (
    <C
      href={url}
      target={url && '_blank'}
      rel={url && 'noreferrer'}
      onPointerMove={spot}
      className={card + ' flex flex-col'}
    >
      <h4 className='text-xl font-bold'>{name}</h4>
      <p className='mt-2 mb-4'>{text}</p>
      <p className='mt-auto text-sm text-[var(--accent)]'>{stack}</p>
    </C>
  );
};
export { ProjectCard };
