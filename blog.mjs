import Post from `./Post.mjs`;

const post = new Post(
  `My first post`,
  `Today I learned how default exports work in ES modules.`
);

post.publish();
