// NASA API response types

export interface ApodData {
  date: string;
  explanation: string;
  hdurl?: string;
  media_type: string;
  title: string;
  url: string;
  copyright?: string;
}

export interface NeoAsteroid {
  id: string;
  name: string;
  nasa_jpl_url: string;
  absolute_magnitude_h: number;
  estimated_diameter: {
    meters: {
      estimated_diameter_min: number;
      estimated_diameter_max: number;
    };
    kilometers: {
      estimated_diameter_min: number;
      estimated_diameter_max: number;
    };
  };
  is_potentially_hazardous_asteroid: boolean;
  close_approach_data: {
    close_approach_date: string;
    close_approach_date_full: string;
    relative_velocity: {
      kilometers_per_hour: string;
      kilometers_per_second: string;
    };
    miss_distance: {
      astronomical: string;
      lunar: string;
      kilometers: string;
    };
  }[];
}

export interface NeoFeed {
  element_count: number;
  near_earth_objects: Record<string, NeoAsteroid[]>;
}

export interface ISSPosition {
  latitude: number;
  longitude: number;
  timestamp: number;
  velocity?: number;
  altitude?: number;
}

export interface MarsPhoto {
  id: number;
  sol: number;
  img_src: string;
  earth_date: string;
  camera: {
    id: number;
    name: string;
    rover_id: number;
    full_name: string;
  };
  rover: {
    id: number;
    name: string;
    landing_date: string;
    launch_date: string;
    status: string;
  };
}

export interface DonkiEvent {
  messageType: string;
  messageID: string;
  messageURL: string;
  messageIssueTime: string;
  messageBody: string;
}

export interface SpaceWeather {
  solarFlares: DonkiEvent[];
  geomagneticStorms: DonkiEvent[];
}
