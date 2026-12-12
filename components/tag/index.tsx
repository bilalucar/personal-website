export const Tag = ({ tag }: { tag: string }) => {
  return (
    <span className='bg-foreground text-background px-3 py-1 rounded-full text-sm'>
      <span aria-hidden='true'>#</span>
      {tag}
    </span>
  );
};

export const TagList = ({ tags }: { tags: string[] }) => {
  return (
    <ul className='flex flex-wrap gap-2'>
      {tags.map((tag) => (
        <li key={tag}>
          <Tag tag={tag} />
        </li>
      ))}
    </ul>
  );
};
