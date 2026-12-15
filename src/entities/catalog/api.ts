import { baseApi } from '@/shared/api';
import z from 'zod';

const carMediaSchema = z.object({
  url: z.string(),
  isCover: z.boolean(),
});
const carSchema = z.object({
  id: z.string(),
  name: z.string(),
  brand: z.string(),
  media: z.array(carMediaSchema),
  transmission: z.string(),
  price: z.number(),
  location: z.string(),
  color: z.string(),
  bodyType: z.string(),
  steering: z.string(),
});
const catalogResponseSchema = z.object({
  success: z.boolean(),
  reason: z.string().optional(),
  data: z.array(carSchema),
  meta: z.object({
    total: z.number(),
    page: z.number(),
    limit: z.number(),
    totalPages: z.number(),
  }),
});

export type Car = z.infer<typeof carSchema>;
type CatalogResult = {
  cars: Car[];
  meta: { total: number; page: number; limit: number; totalPages: number };
};

export const catalogApi = baseApi.injectEndpoints({
  endpoints: (create) => ({
    getCars: create.query<CatalogResult, { limit: number; page: number, brand?: string[], bodyType?: string[], minPrice?: number, maxPrice?: number }>({
      query: ({ limit, page, brand, bodyType, minPrice, maxPrice }) => {
        const params = new URLSearchParams({ limit: String(limit), page: String(page)  });
        brand?.forEach((item) => params.append('brand', item));
        bodyType?.forEach((item) => params.append('bodyType', item));
        if (minPrice != null) params.set('minPrice', String(minPrice));
        if (maxPrice != null) params.set('maxPrice', String(maxPrice));
        return { url: 'cars/info', params };
      },
      transformResponse: (res: unknown): CatalogResult => {
        const parsed = catalogResponseSchema.parse(res);
        return { cars: parsed.data, meta: parsed.meta };
      },
      serializeQueryArgs: ({ endpointName, queryArgs }) => {
        const rest = { ...queryArgs, page: undefined };
        return `${endpointName}-${JSON.stringify(rest)}`;
      },
      merge: (current, incoming) => {
        if (incoming.meta.page === 1) {
          current.cars = incoming.cars;
        } else {
          current.cars.push(...incoming.cars);
        }
        current.meta = incoming.meta;
      },
      forceRefetch: ({ currentArg, previousArg }) => currentArg?.page !== previousArg?.page || currentArg?.brand !== previousArg?.brand,
    }),
  }),
  overrideExisting: true,
});
