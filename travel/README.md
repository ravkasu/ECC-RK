# HydTrips

A travel itinerary site for trips that start in Hyderabad. Plain HTML, CSS and JavaScript, with no build step.

**Open it:** double-click `index.html`. **Host it:** upload the whole folder to any static host.

## Add a trip

1. Copy a file in `data/trips/`, such as `goa.js`, and change the values.
2. Add one line for it in `index.html`, beside the other trips.

You can also make one on the "Plan your own" page, press "Copy as data file", and save that text in `data/trips/`.

## What a trip file holds

| Field | Meaning |
|---|---|
| `id`, `name`, `days`, `nights`, `blurb` | Basics. The page address is `#trip-<id>` |
| `themes` | Any of `beach`, `hills`, `heritage`, `water`, for the home page filters |
| `paths` | `flight` end point, `train` end point, `ferry` line. Vehicles move along these |
| `stops` | Pins, cards and day plan. `cat` is `transit`, `places`, `hotels`, `food` or `essentials` |
| `plan` | One title per day |
| `budget` | Rows with a `rate`, or `null` when no price is known. `per` is `person`, `room-night`, `day` or `group` |
| `shorter` | Days to leave out when the visitor picks fewer days, in order. `last` renames the final day, `route` replaces the route text |
| `longer` | Days to add when the visitor picks more days, in order. `after` is the day it follows, with its own `title` and `stops` |
| `visa`, `country` | Only for trips abroad. Fee, stay, papers, sources and the date they were checked. A trip with `visa` shows under "Visa on arrival" |
| `pack`, `checks` | Packing list and "Check before you book" notes |

A budget row with a `stop` id is left out when that stop is not in the chosen length.

The visa page also reads `data/visa.js`. Rules are for ordinary Indian passports and change often, so re-check them and update the dates.

Each stop has a `scene` (an illustration from `assets/js/scenes.js`) and may have a `photo`, either a file in `assets/photos/` or an https link. The illustration shows if the photo can't load.

## Credits

Photos in `assets/photos` are from Unsplash. Leaflet, Bootstrap, Bootstrap Icons and Inter are included in `assets/vendor`. Coastlines come from GSHHG (LGPL). Street and satellite tiles are from Esri, and place search is from OpenStreetMap Nominatim. Check their usage terms before launching a busy public site.
