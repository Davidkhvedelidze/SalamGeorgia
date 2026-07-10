export interface TripRequestInput {
  fullName: string;
  whatsapp: string;
  country: string;
  travelDates: string;
  adults: number;
  children: number;
  interests: string[];
  airportPickup: "yes" | "no" | "not-sure";
  message: string;
  website?: string;
}

export interface TripRequestRecord extends TripRequestInput {
  id: string;
  createdAt: string;
  status: "new";
}
