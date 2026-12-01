export const categories = [
  { id: 'path', label: 'Path obstruction', route: 'Grounds or public-realm team', detail: 'Include the path segment and what is blocking it.' },
  { id: 'lift', label: 'Lift outage', route: 'Building or station maintenance', detail: 'Include the lift identifier and floor or platform served.' },
  { id: 'entrance', label: 'Entrance barrier', route: 'Building accessibility team', detail: 'Include the entrance name and the access feature affected.' },
  { id: 'crossing', label: 'Crossing signal', route: 'Traffic signal maintenance', detail: 'Include the junction and the direction of the crossing.' },
  { id: 'sign', label: 'Wayfinding', route: 'Signage or visitor services', detail: 'Include the last visible sign and the destination you were trying to reach.' }
];

// All examples are synthetic. Keep evaluation cases in tests/evaluation.mjs.
export const training = {
  path: [
    'Delivery crates are blocking the footpath by the market.', 'A fallen branch cuts off the sidewalk.',
    'Construction fencing blocks the accessible walkway.', 'Bikes parked across the pedestrian path leave no room.',
    'Bins are obstructing the pavement at the park.', 'A parked scooter blocks the pavement beside the bus shelter.',
    'Scaffolding narrows the footpath and the detour has no curb cut.', 'The sidewalk is blocked by stacked pallets.',
    'Loose gravel and a trench make the walking path impassable.', 'A temporary barrier closes the shared path.',
    'Cars park on the paved walkway and force people into the road.', 'A food cart occupies the whole pedestrian walkway.'
  ],
  lift: [
    'The lift is out of service at the station.', 'The elevator door will not open on the second floor.',
    'Lift marked broken on the platform. I cannot reach the concourse.', 'The elevator call button does nothing.',
    'The lift is shut down for maintenance and there is no alternative.', 'Both elevators are out of order in the tower.',
    'The accessible lift keeps stopping between floors.', 'The elevator at the transit hub is offline today.',
    'Lift display says fault and the car has been stationary all day.', 'The platform lift has stopped working.',
    'White tape covers the elevator controls and it is unavailable.', 'The lift is broken again at the station platform.'
  ],
  entrance: [
    'The automatic entrance door opener does not work.', 'The accessible entrance is locked after six.',
    'The front door has a high step and no ramp.', 'The building entrance ramp is too steep.',
    'A raised threshold at the doorway prevents wheelchair access.', 'The door is heavy and the push plate is broken.',
    'The accessible side entrance is locked during opening hours.', 'There is only a revolving door at the main entrance.',
    'The ramp at the lobby entrance has a missing handrail.', 'The main doorway is too narrow for a wheelchair.',
    'The automatic door closes before a wheelchair clears the entrance.', 'Visitors must use steps at the front entrance.'
  ],
  crossing: [
    'The pedestrian signal button at the junction does not respond.', 'The walk light never turns green at the crossing.',
    'The audible crossing signal is silent.', 'The pedestrian countdown is too short to cross the road.',
    'The traffic signal stays red for pedestrians at the intersection.', 'The crossing push button is damaged.',
    'The crosswalk light is dark even when the signal changes.', 'The audible beeper at the pedestrian crossing has stopped.',
    'The green man goes out before I reach the other curb.', 'The junction pedestrian light flickers and the countdown is blank.',
    'The button to request a walk phase at the intersection is stuck.', 'The crosswalk signal has no sound after the roadworks.'
  ],
  sign: [
    'There is no directional signage to the step-free route.', 'Signs for the accessible toilet point to the wrong corridor.',
    'The directory sign is unreadable and the arrows are faded.', 'Wayfinding signs lead visitors up stairs instead of to the ramp.',
    'No tactile signage identifies the washrooms.', 'A sign points to a closed corridor with no directions around it.',
    'The signs for platform two have missing arrows.', 'The building map does not show the accessible entrance.',
    'There is no sign telling visitors which corridor reaches the clinic.', 'The directional signs and the site map contradict each other.',
    'The signage has tiny lettering and no contrast.', 'All wayfinding arrows disappear after the ticket hall.'
  ]
};

export const examples = [
  { label: 'Station lift', location: 'Harbour Station · Platform 2', report: 'The lift from Platform 2 to the concourse is out of service. The elevator call button is dark and the display says fault.' },
  { label: 'Blocked footpath', location: 'Market Walk · South gate', report: 'Delivery crates and bins block the footpath at the south gate. There is no room to pass on the pavement.' },
  { label: 'Missing directions', location: 'Civic Hall · Level 1', report: 'The sign for the accessible toilet points to the wrong corridor. After the lobby there are no directional arrows.' },
  { label: 'Unclear report', location: 'Oak Square · West wing', report: 'Something is difficult near the west side. It happened yesterday too.' }
];
