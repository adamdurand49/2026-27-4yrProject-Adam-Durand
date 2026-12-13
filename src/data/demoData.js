// Demo data so the app works without a car or OBD-II adapter.
// Later, this will be replaced by real data read from the adapter.

export const vehicle = {
  name: 'Demo Car',
  fuel: 'Petrol',
  protocol: 'ISO 15765-4 (CAN)',
};

export const faultCodes = [
  {
    code: 'P0300',
    title: 'Engine misfiring',
    severity: 'Check soon',
    type: 'Stored',
    summary: 'Avoid long drives until it is checked.',
    meaning:
      'One or more cylinders are not firing properly. The engine may feel rough or shake, especially when accelerating.',
    canDrive: 'Short trips only. Get it checked soon, as a misfire can damage the catalytic converter.',
    causes: ['Worn spark plugs', 'Faulty ignition coil', 'Vacuum leak', 'Fuel injector problem', ],
    warning: 'If the engine light is flashing, pull over safely and call for help.',
    diyTip: 'Start by checking the spark plugs. Needs basic tools.',
  },
  {
    code: 'P0420',
    title: "Catalytic converter isn't working well",
    severity: 'Not urgent',
    type: 'Stored',
    summary: 'Fine to drive. Get it checked in the next few weeks.',
    meaning:
      'The catalytic converter cleans your exhaust, and it is not doing that as well as it should. The car usually drives normally, but it may fail its NCT.',
    canDrive: 'Yes, for now. Go sooner if the engine shakes or you smell rotten eggs.',
    causes: ['Worn catalytic converter', 'Faulty rear oxygen sensor', 'Exhaust leak before the sensor', 'Engine misfire (see P0300)'],
  },
  {
    code: 'P0171',
    title: 'Engine running lean',
    severity: 'Not urgent',
    type: 'Pending',
    summary: 'Too much air or too little fuel. Not confirmed yet.',
    meaning:
      'The engine is getting more air or less fuel than it expects. "Pending" means the car spotted it once and will check again on the next drive.',
    canDrive: 'Yes. Keep an eye on it and scan again after a few drives.',
    causes: ['Vacuum leak', 'Dirty mass airflow sensor', 'Weak fuel pump', 'Clogged fuel filter'],
  },
];

// Returns slightly different values each time, to imitate live sensor data.
export function getLiveData() {
  const wobble = (base, range) => base + Math.round((Math.random() - 0.5) * range);
  return {
    rpm: wobble(780, 40),
    coolant: wobble(88, 2),
    battery: (14.1 + (Math.random() - 0.5) * 0.2).toFixed(1),
    speed: 0,
  };
}
