import { createClient } from 'next-sanity'

export const config = {
  dataset: import.meta.env.VITE_SANITY_DATASET || "production",
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID,
  apiVersion: "2021-08-11",
  useCdn: false,
};

export const sanityClient = createClient(config)
