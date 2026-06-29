type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export default async function PostPage() {
  const result = await fetch('https://jsonplaceholder.typicode.com/posts');
  const data = (await result.json()) as Post[];
  return (
    <ul>
      {data.map((el) => (
        <li key={el.id}>{el.title}</li>
      ))}
    </ul>
  );
}
