interface propertyResponse {
  id: number;
  propertyName: string;
  propertyType: string;
  physicalAddress: string;
  city: string;
  county: string;
  description: string;
  occupiedUnits: number;
  enabled: boolean;
  status: string;
  images: {
    id: number;
    imageUrl: string;
    primaryImage: boolean;
  }[];
  createdAt: string;
}
