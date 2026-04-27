import index from './index.html';
import our_region from './project/our-region/our-region.html';

const server = Bun.serve({
  port: 3000,
  routes: {
    "/": index,
    "/our-region": our_region, 
  }
});

console.log(`Listening on ${server.url}`);