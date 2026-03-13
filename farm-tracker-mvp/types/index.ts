export type Workspace = "farmer" | "research";
export type Role = "admin" | "agent" | "user";

export type Coordinate = {
  lat: number;
  lng: number;
};

export type FieldBoundary = {
  id: string;
  name: string;
  workspace: Workspace;
  cropOrTrial: string;
  vertices: Coordinate[];
  notes?: string;
};

export type ScheduleItem = {
  id: string;
  workspace: Workspace;
  roleScope: Role;
  farmName: string;
  fieldName: string;
  title: string;
  operationType: "irrigation" | "fertilizer" | "chemical" | "scouting" | "sampling";
  date: string;
  status: "planned" | "proposed" | "complete";
  notes?: string;
};

export type WeatherSummary = {
  latitude: number;
  longitude: number;
  timezone: string;
  current?: {
    time: string;
    temperature_2m?: number;
    relative_humidity_2m?: number;
    precipitation?: number;
    wind_speed_10m?: number;
  };
  daily?: {
    time: string[];
    temperature_2m_max?: number[];
    temperature_2m_min?: number[];
    precipitation_sum?: number[];
  };
};
