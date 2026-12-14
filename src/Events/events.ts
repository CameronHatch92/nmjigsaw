import { PuzzleEvent } from './structs'

const events: PuzzleEvent[] = [
  {
    title: 'Super Saturday Mini Tourney #6',
    startsAt: new Date('2026-08-29T15:00:00.000Z'),
    city: 'Albuquerque',
    types: ['speed'],
    logoName: 'speedPuzzling',
    registrationLink: 'https://www.speedpuzzling.com/super.html#/',
  },
  {
    title: 'Puzzle Challenge - WEST',
    startsAt: new Date('2026-08-06T01:00:00.000Z'),
    city: 'Albuquerque',
    types: ['speed'],
    logoName: 'sliceAndDice',
    infoLink:
      'https://sliceanddicepizzeria.com/event/puzzle-challenge-west/2026-08-05/',
  },
  {
    title: 'Puzzle Challenge - EAST',
    startsAt: new Date('2026-08-13T01:00:00.000Z'),
    city: 'Albuquerque',
    types: ['speed'],
    logoName: 'sliceAndDice',
    infoLink:
      'https://sliceanddicepizzeria.com/event/puzzle-challenge-east/2026-08-12/',
  },
  {
    title: 'Puzzle Challenge - WEST',
    startsAt: new Date('2026-09-03T01:00:00.000Z'),
    city: 'Albuquerque',
    types: ['speed'],
    logoName: 'sliceAndDice',
    infoLink:
      'https://sliceanddicepizzeria.com/event/puzzle-challenge-west/2026-09-02/',
  },
  {
    title: 'Puzzle Challenge - EAST',
    startsAt: new Date('2026-09-10T01:00:00.000Z'),
    city: 'Albuquerque',
    types: ['speed'],
    logoName: 'sliceAndDice',
    infoLink:
      'https://sliceanddicepizzeria.com/event/puzzle-challenge-east/2026-09-09/',
  },
  {
    title: 'Super Saturday Warm-up',
    startsAt: new Date('2026-08-22T18:30:00.000Z'),
    city: 'Albuquerque',
    types: ['speed'],
    infoLink: 'https://www.facebook.com/events/2251442822077446',
  },
  {
    title: 'Puzzle Competition (Rio Rancho Public Libraries)',
    startsAt: new Date('2026-08-29T19:00:00.000Z'),
    city: 'Rio Rancho',
    types: ['speed'],
    logoName: 'rioRanchoLibrary',
    infoLink:
      'https://riorancholibraries.events.mylibrary.digital/event?id=261350',
  },
  {
    title: 'Puzzle Challenge - WEST',
    startsAt: new Date('2026-10-08T01:00:00.000Z'),
    city: 'Albuquerque',
    types: ['speed'],
    logoName: 'sliceAndDice',
    infoLink:
      'https://sliceanddicepizzeria.com/event/puzzle-challenge-west/2026-10-07/',
  },
  {
    title: 'Puzzle Challenge - EAST',
    startsAt: new Date('2026-10-15T01:00:00.000Z'),
    city: 'Albuquerque',
    types: ['speed'],
    logoName: 'sliceAndDice',
    infoLink:
      'https://sliceanddicepizzeria.com/event/puzzle-challenge-east/2026-10-14/',
  },
  {
    title: 'Puzzles and Pints: Speed Puzzling Competition',
    startsAt: new Date('2026-09-19T19:00:00.000Z'),
    city: 'Albuquerque',
    types: ['speed'],
    logoName: 'canteen',
    registrationLink:
      'https://runsignup.com/TicketEvent/PuzzlesAndPintsTaproom',
  },
  {
    title: 'NMJPA Unboxed Pairs Contest!',
    startsAt: new Date('2026-09-20T20:00:00.000Z'),
    city: 'Albuquerque',
    types: ['speed'],
    infoLink: 'https://www.facebook.com/events/1692293338541765',
  },
  {
    title: 'NMPA Contest Series: Solo Wooden Puzzle Contest',
    startsAt: new Date('2026-10-22T00:00:00.000Z'),
    city: 'Albuquerque',
    types: ['speed'],
    infoLink: '/#/events/oct_wooden_2026',
  },
  {
    title: 'Halloween Puzzle Party and Swap!',
    startsAt: new Date('2026-11-01T20:00:00.000Z'),
    city: 'Albuquerque',
    types: ['casual', 'swap'],
    infoLink: '/#/events/nov_halloween_2026',
  },
  {
    title: 'Clovis Civic Center: The Great Puzzle Race',
    startsAt: new Date('2026-10-04T19:00:00.000Z'),
    city: 'Clovis',
    types: ['speed', 'swap'],
    logoName: 'clovis',
    registrationLink:
      'https://checkout.square.site/merchant/7RMQKYCY3Z956/checkout/3UQX4H2L4W4M35EZYHOF43Q6?fbclid=IwY2xjawUqOURleHRuA2FlbQIxMABwZG9mAWJyaWQRMWFmdFAzbUp4aE9KSnZPakRzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEe6Ls_76vLZjuLPvFDjjAFIa7nQd5w-LfkIxDDj4dEmB9ho3XbVcZJ5-wKRsQ_aem_UqOkxhzvzG7D-LfwAZIHIw',
  },
  {
    title: 'NMJPA Contest Series: Trifecta',
    startsAt: new Date('2026-11-21T01:00:00.000Z'),
    city: 'Albuquerque',
    types: ['speed'],
    infoLink: '/#/events/nov_trifecta_2026',
  },
  {
    title: 'NMJPA Contest Series: Pair of Pairs Relays',
    startsAt: new Date('2026-12-17T01:00:00.000Z'),
    city: 'Albuquerque',
    types: ['speed'],
    infoLink: '/#/events/dec_pairs_2026',
  },
  {
    title: 'Intergenerational Puzzle Palooza Competition',
    startsAt: new Date('2026-12-12T18:00:00.00Z'),
    city: 'Albuquerque',
    types: ['speed'],
    infoLink:
      'https://www.cabq.gov/seniors/events/intergenerational-puzzle-palooza-competition',
    logoName: 'albuquerque',
  },
  {
    title: 'Super Saturday Mini Tourney #8',
    startsAt: new Date('2027-01-30T16:00:00.000Z'),
    city: 'Albuquerque',
    types: ['speed'],
    logoName: 'speedPuzzling',
    registrationLink: 'https://www.speedpuzzling.com/super.html#/',
  },
  {
    title: 'Puzzles and Pints: Speed Puzzling Competition',
    startsAt: new Date('2027-01-09T19:00:00.000Z'),
    city: 'Albuquerque',
    types: ['speed'],
    logoName: 'canteen',
    registrationLink:
      'https://runsignup.com/TicketEvent/taproompuzzlesandpints',
  },
  {
    title: 'Puzzle Challenge - WEST',
    startsAt: new Date('2027-01-07T01:00:00.000Z'),
    city: 'Albuquerque',
    types: ['speed'],
    logoName: 'sliceAndDice',
    infoLink:
      'https://sliceanddicepizzeria.com/event/puzzle-challenge-west/2027-01-06/',
  },
  {
    title: 'Puzzle Challenge - EAST',
    startsAt: new Date('2027-01-14T01:00:00.000Z'),
    city: 'Albuquerque',
    types: ['speed'],
    logoName: 'sliceAndDice',
    infoLink:
      'https://sliceanddicepizzeria.com/event/puzzle-challenge-east/2027-01-13/',
  },
  {
    title: 'Puzzle Challenge - WEST',
    startsAt: new Date('2027-02-04T01:00:00.000Z'),
    city: 'Albuquerque',
    types: ['speed'],
    logoName: 'sliceAndDice',
    infoLink:
      'https://sliceanddicepizzeria.com/event/puzzle-challenge-west/2027-02-03/',
  },
  {
    title: 'Puzzle Challenge - EAST',
    startsAt: new Date('2027-02-11T01:00:00.000Z'),
    city: 'Albuquerque',
    types: ['speed'],
    logoName: 'sliceAndDice',
    infoLink:
      'https://sliceanddicepizzeria.com/event/puzzle-challenge-east/2027-02-10/',
  },
  {
    title: 'Puzzle Challenge - WEST',
    startsAt: new Date('2027-03-04T01:00:00.000Z'),
    city: 'Albuquerque',
    types: ['speed'],
    logoName: 'sliceAndDice',
    infoLink:
      'https://sliceanddicepizzeria.com/event/puzzle-challenge-west/2027-03-03/',
  },
  {
    title: 'Puzzle Challenge - EAST',
    startsAt: new Date('2027-03-11T01:00:00.000Z'),
    city: 'Albuquerque',
    types: ['speed'],
    logoName: 'sliceAndDice',
    infoLink:
      'https://sliceanddicepizzeria.com/event/puzzle-challenge-east/2027-03-10/',
  },
  {
    title: 'Puzzle Challenge - WEST',
    startsAt: new Date('2027-04-08T00:00:00.000Z'),
    city: 'Albuquerque',
    types: ['speed'],
    logoName: 'sliceAndDice',
    infoLink:
      'https://sliceanddicepizzeria.com/event/puzzle-challenge-west/2027-04-07/',
  },
  {
    title: 'Puzzle Challenge - EAST',
    startsAt: new Date('2027-04-15T00:00:00.000Z'),
    city: 'Albuquerque',
    types: ['speed'],
    logoName: 'sliceAndDice',
    infoLink:
      'https://sliceanddicepizzeria.com/event/puzzle-challenge-east/2027-04-14/',
  },
]

export default events
