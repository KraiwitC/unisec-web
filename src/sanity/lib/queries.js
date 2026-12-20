import { groq } from "next-sanity";

export const partnersQuery = groq`
  *[_type == "partner"] | order(displayOrder asc, _createdAt asc) {
    _id,
    name,
    image,
    website,
  }
`;

export const sponsorsQuery = groq`
  *[_type == "sponsor"] | order(displayOrder asc, _createdAt asc) {
    _id,
    name,
    image,
    website,
  }
`;
