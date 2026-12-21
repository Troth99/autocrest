// Return the distance in kilometres for two odometer readings in miles.
export function tripKilometres(startMiles: number, endMiles: number) {
  return (endMiles - startMiles) / 1.609344;
}
