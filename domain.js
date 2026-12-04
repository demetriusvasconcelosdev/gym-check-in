export class Gyms {
  places = new Map();
  visits = [];
  register(name, lat, lon) {
    if (
      !name ||
      !Number.isFinite(lat) ||
      !Number.isFinite(lon) ||
      Math.abs(lat) > 90 ||
      Math.abs(lon) > 180
    )
      throw Error("Invalid gym");
    const gym = { id: crypto.randomUUID(), name, lat, lon };
    this.places.set(gym.id, gym);
    return gym;
  }
  checkIn(member, id, lat, lon, time = new Date()) {
    const gym = this.places.get(id);
    if (
      !gym ||
      !member ||
      ![lat, lon].every(Number.isFinite) ||
      Math.abs(lat) > 90 ||
      Math.abs(lon) > 180
    )
      throw Error("Invalid location");
    const rad = Math.PI / 180;
    const h =
      Math.sin(((lat - gym.lat) * rad) / 2) ** 2 +
      Math.cos(lat * rad) *
        Math.cos(gym.lat * rad) *
        Math.sin(((lon - gym.lon) * rad) / 2) ** 2;
    if (12742000 * Math.asin(Math.sqrt(h)) > 100) throw Error("Too far");
    const day = time.toISOString().slice(0, 10);
    if (this.visits.some((x) => x.member === member && x.day === day))
      throw Error("Already checked in");
    const visit = {
      id: crypto.randomUUID(),
      member,
      gym: id,
      day,
      time,
      verified: false,
    };
    this.visits.push(visit);
    return visit;
  }
  validate(id, now = new Date()) {
    const visit = this.visits.find((x) => x.id === id);
    if (
      !visit ||
      now - visit.time > 600000 ||
      now < visit.time ||
      visit.verified
    )
      throw Error("Invalid window");
    visit.verified = true;
    return visit;
  }
}
