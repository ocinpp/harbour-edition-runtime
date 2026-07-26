import { mockMembers, mockPhotos } from '../data/mockPhotos'
import type { CommunityMember, GalleryRepository, PhotoTile } from '../types/gallery'

export class MockGalleryRepository implements GalleryRepository {
  async listPhotos(): Promise<PhotoTile[]> {
    return mockPhotos.map((photo) => ({ ...photo }))
  }

  async listMembers(): Promise<CommunityMember[]> {
    return mockMembers.map((member) => ({ ...member }))
  }
}

// Replace this adapter with an HTTP implementation when a backend is ready.
export const galleryRepository: GalleryRepository = new MockGalleryRepository()
