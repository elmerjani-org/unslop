import { createClient } from 'redis'

const redisClient = createClient({
  url: `redis://${process.env.REDIS_HOST ?? 'localhost'}:${process.env.REDIS_PORT ?? 6379}`,
})

redisClient.on('error', (err) => console.log('Error', err))

await redisClient.connect()

const setKeyReply = await redisClient.set('octocat', 'Mona the Octocat')
console.log('Reply: ' + setKeyReply)

const setFieldOctocatReply = await redisClient.hSet('species', 'octocat', 'Cat and Octopus')
console.log('Reply: ' + setFieldOctocatReply)

const setFieldDinotocatReply = await redisClient.hSet('species', 'dinotocat', 'Dinosaur and Octopus')
console.log('Reply: ' + setFieldDinotocatReply)

const setFieldRobotocatReply = await redisClient.hSet('species', 'robotocat', 'Cat and Robot')
console.log('Reply: ' + setFieldRobotocatReply)

const replies = await redisClient.hKeys('species')
console.log(replies.length + ' replies:')
replies.forEach((reply, i) => {
  console.log('    ' + i + ': ' + reply)
})

await redisClient.quit()
