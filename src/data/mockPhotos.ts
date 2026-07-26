import type { CommunityMember, PhotoTile } from '../types/gallery'

export const pexelsPhotoPool = [
  '/photos/pexels-harbour-01.jpg',
  '/photos/pexels-harbour-02.jpg',
  '/photos/pexels-harbour-03.jpg',
  '/photos/pexels-harbour-04.jpg',
  '/photos/pexels-harbour-05.jpg',
  '/photos/pexels-harbour-06.jpg',
  '/photos/pexels-harbour-07.jpg',
  '/photos/pexels-harbour-08.jpg',
  '/photos/pexels-harbour-09.jpg',
  '/photos/pexels-harbour-10.jpg',
  '/photos/pexels-harbour-11.jpg',
  '/photos/pexels-harbour-12.jpg',
  '/photos/pexels-harbour-13.jpg',
  '/photos/pexels-harbour-14.jpg',
  '/photos/pexels-harbour-15.jpg',
  '/photos/pexels-harbour-19.jpg',
  '/photos/pexels-harbour-20.jpg',
  '/photos/pexels-harbour-21.jpg',
  '/photos/pexels-harbour-22.jpg',
  '/photos/pexels-harbour-23.jpg',
  '/photos/pexels-harbour-24.jpg',
  '/photos/pexels-harbour-25.jpg',
  '/photos/pexels-harbour-26.jpg',
  '/photos/pexels-harbour-27.jpg',
]

export const mockPhotos: PhotoTile[] = [
  { id: 'l-01', size: 'lg', tone: 'sky', column: 1, row: 1, alt: 'Tall harbour skyline at dusk' },
  { id: 's-01', size: 'sm', tone: 'sage', column: 1, row: 5, alt: 'Green harbour buildings' },
  { id: 's-02', size: 'sm', tone: 'ochre', column: 3, row: 5, alt: 'Warm city lights' },
  { id: 'm-01', size: 'md', tone: 'harbour', column: 5, row: 1, alt: 'Hong Kong skyline over water' },
  { id: 'm-02', size: 'md', tone: 'stone', column: 5, row: 4, alt: 'City blocks reflected in the harbour' },
  { id: 's-03', size: 'sm', tone: 'ochre', column: 8, row: 1, alt: 'Golden tower details' },
  { id: 's-04', size: 'sm', tone: 'harbour', column: 8, row: 3, alt: 'Harbour wall and towers' },
  { id: 's-05', size: 'sm', tone: 'sage', column: 8, row: 5, alt: 'Sage green skyline' },
  { id: 's-06', size: 'sm', tone: 'stone', column: 10, row: 1, alt: 'Stone coloured cityscape' },
  { id: 's-07', size: 'sm', tone: 'sky', column: 10, row: 3, alt: 'Blue city lights' },
  { id: 'xs-01', size: 'xs', tone: 'ochre', column: 10, row: 5, alt: 'Tiny warm harbour detail' },
  { id: 'xs-02', size: 'xs', tone: 'sage', column: 11, row: 5, alt: 'Tiny sage harbour detail' },
  { id: 'xs-03', size: 'xs', tone: 'sky', column: 10, row: 6, alt: 'Tiny blue harbour detail' },
  { id: 'xs-04', size: 'xs', tone: 'stone', column: 11, row: 6, alt: 'Tiny stone harbour detail' },
  { id: 's-08', size: 'sm', tone: 'harbour', column: 12, row: 1, alt: 'Deep blue harbour skyline' },
  { id: 's-09', size: 'sm', tone: 'sage', column: 12, row: 3, alt: 'Green harbour skyline' },
  { id: 's-10', size: 'sm', tone: 'ochre', column: 12, row: 5, alt: 'Ochre city lights' },
  { id: 'xs-05', size: 'xs', tone: 'sky', column: 14, row: 1, alt: 'Small blue city study' },
  { id: 'xs-06', size: 'xs', tone: 'sage', column: 14, row: 2, alt: 'Small green city study' },
  { id: 'xs-07', size: 'xs', tone: 'ochre', column: 14, row: 3, alt: 'Small gold city study' },
  { id: 'xs-08', size: 'xs', tone: 'stone', column: 14, row: 4, alt: 'Small stone city study' },
  { id: 'xs-09', size: 'xs', tone: 'harbour', column: 14, row: 5, alt: 'Small deep harbour study' },
  { id: 'xs-10', size: 'xs', tone: 'sky', column: 14, row: 6, alt: 'Small blue harbour study' },
]

mockPhotos.forEach((photo, index) => {
  photo.imageUrl = pexelsPhotoPool[index % pexelsPhotoPool.length]
})

export const mockMembers: CommunityMember[] = [
  { id: 'm1', name: 'Mina', initials: 'MI', tone: 'ochre' },
  { id: 'm2', name: 'Kai', initials: 'K', tone: 'sky' },
  { id: 'm3', name: 'Jo', initials: 'J', tone: 'sage' },
  { id: 'm4', name: 'Tao', initials: 'T', tone: 'stone' },
  { id: 'm5', name: 'Lea', initials: 'L', tone: 'harbour' },
]
