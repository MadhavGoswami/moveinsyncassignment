export type Trip = {
  tripId: string;
  driverId: string;
  driverName: string;
};

export type Submission = {
  tripId: string;
  rating: Rating;
  comment?: string;
  onTime: boolean;
  cabClean: boolean;
};
export type Rating = 1 | 2 | 3 | 4 | 5;
