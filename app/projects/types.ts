// types.ts
export interface TechStack {
  id: number;
  TechName: string;
}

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
}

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
  ProjectImage: {
    data: {
      attributes: ProjectImage;
    };
  };
}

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
