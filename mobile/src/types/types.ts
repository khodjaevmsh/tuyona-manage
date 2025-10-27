import {Float} from 'react-native/Libraries/Types/CodegenTypes';

export type User = {
  id: number;
  username: string;
  first_name: string;
  last_name: string;
  avatar?: string;
  phone_number: string;
};

export type Banner = {
  id: number;
  photo: string;
  position: number;
  target_url: string;
};

export interface ICategory {
  category: {
    title: string;
    photo: string | null;
    icon: string | null;
    id: number;
  };
  food?: boolean;
  index: number;
  length?: number | undefined;
}

export type WishList = {
  id: number;
  service: {
    id: number;
    partner: number;
    title: string;
    service_provider: {
      id: number;
      name: string;
      short_description: string;
    };
  };
  created_at: Date;
};
export type Category = {
  icon: string;
  id: number;
  photo: string;
  title: string;
};

export type Cart = {
  id: number;
  user: number;
  service: {
    id: number;
    service_provider: {
      id: number;
      name: string;
      short_description: string;
    };
    title: string;
  };
  count: string;
  price: string;
  price_with_discount: string;
  total: string;
  total_with_discount: string;
  is_quantitative: boolean;
};

export type Service = {
  id: number;
  name: string;
  service_provider: number;
  title: string;
  short_description: string;
  price: string;
  price_with_discount: string;
  position: number;
  is_quantitative: boolean;
  promotion: null;
  categories: [
    {
      id: number;
      title: string;
      icon: null;
      photo: null;
    },
  ];
  photos: [
    {
      id: number;
      photo: string;
    },
  ];
  in_wishlist: boolean;
  characteristics: [];
  avg_rating: Float;
};

export type Characteristics = {
  char_value: string;
  characteristic_type: string;
  MULTI_CHOICE: string;
  icon: string;
  id: number;
  title: string;
};

export type Providers = {
  id: string;
  name: string;
  short_description: string;
  description: string;
  logo: string;
  provider_type: string;
  latitude: string;
  longitude: string;
  photos: {
    id: string;
    photo: string;
  }[];
  characteristics: Characteristics[];
  total_reviews: number;
  avg_rating: Float;
  user_review: number;
  is_reviewed: boolean;
  views_count: number;
  views_count_week: number;
  review_count_0: number;
  review_count_1: number;
  review_count_2: number;
  review_count_3: number;
  review_count_4: number;
  review_count_5: number;
};

export type ProviderMarker = {
  avg_rating: Float;
  characteristics: Characteristics[];
  contacts: [];
  id: number;
  in_wishlist: boolean;
  is_new: boolean;
  latitude: string;
  longitude: string;
  logo: string;
  main_photo: string;
  name: string;
  photos: [];
  provider_type: string;
  short_description: string;
  total_reviews: number;
};
