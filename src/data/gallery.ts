// Add your own lab photographs here. Put the image files in public/images/gallery/.
// Photos appear in the same order as the entries below.
export type GalleryPhoto = {
  src: string;
  alt: string;
  caption: string;
};

export const gallery: GalleryPhoto[] = [
  // Copy this example and remove the leading "//" from each line:
  // {
  //   src: "/images/gallery/first-group-photo.jpg",
  //   alt: "Members of the Sari Lab",
  //   caption: "Write the date, names, and details of the photo here.",
  // },
];
