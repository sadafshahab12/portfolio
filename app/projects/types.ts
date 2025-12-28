// --------------------
// Tech Stack
// --------------------
export interface TechStack {
  id: number;
  TechName: string;
}

// --------------------
// Project Image Formats
// --------------------
export interface ProjectImageFormat {
  name: string;
  hash: string;
  ext: string;
  mime: string;
  path: string | null;
  width: number;
  height: number;
  size: number;
  sizeInBytes: number;
  url: string;
}

export interface ProjectImageFormats {
  thumbnail: ProjectImageFormat;
  small: ProjectImageFormat;
  medium: ProjectImageFormat;
  large: ProjectImageFormat;
}

// --------------------
// Project Image
// --------------------
export interface ProjectImage {
  id: number;
  documentId: string;
  name: string;
  alternativeText: string;
  caption: string;
  width: number;
  height: number;
  formats: ProjectImageFormats;
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl: string | null;
  provider: string;
  provider_metadata: any;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

// --------------------
// Project
// --------------------
export interface Project {
  id: number;
  documentId: string;
  title: string;
  description: string;
  category: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  RepoUrl: string;
  LiveLink: string;
  slug: string;
  TechStack: TechStack[];
  ProjectImage: ProjectImage; // ✅ flattened media
}

// --------------------
// API Response
// --------------------
export interface ApiResponse {
  data: Project[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}
export interface  PushProject {
  title: string;
  description: string;
  githubUrl: string;
  liveUrl?: string;
  techStack: string[];
  featured: boolean;
}
