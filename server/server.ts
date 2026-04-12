import figlet from "figlet"
const server = Bun.serve({
  port: 3000,
  routes: {
    "/figlet": () => {
      const body = figlet.textSync('Bun!')
      return new Response(body)
    }
  }
})
process.on('SIGINT', () => {
  server.stop();
  process.exit(0);
})
console.log(`Listening on ${server.url}`)

