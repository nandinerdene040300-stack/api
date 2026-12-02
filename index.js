const main = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const result = await response.json();
  for ( let i = 0; i < result.length; i++) {
    console.log( result[i].name, `-`, result[i].email );
  }
};
main();

// const userIds = [1, 3, 5];
// userIds.forEach(async (userId) => {
//   const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
//   const result = await response.json();
//   console.log(result);
//   result.forEach((post) => {
//     console.log(userId, post.title, post.body);
//   });
// });
