export interface Category {
  id: string;
  nameTr: string;
  nameEn: string;
  description: string;
  pageStart: number;
  pageEnd: number;
  icon: string;
  color: string;
  itemCount: number;
  codeCount: number;
}

export interface ProductVariant {
  code: string;
  altCode: string;
  range: string;
  boxQty: string;
  rals: string[];
  values: string;
}

export interface Product {
  id: string;
  page: number;
  categoryId: string;
  subGroup: string;
  type: 'product' | 'system' | 'guide';
  titleTr: string;
  titleEn: string;
  summaryTr: string;
  image: string;
  thumb: string;
  codes: string[];
  specs: Record<string, string>;
  tags: string[];
  variants: ProductVariant[];
  searchText: string;
}

export interface CatalogPage {
  page: number;
  categoryId: string;
  title: string;
  isDivider: boolean;
  image: string;
  thumb: string;
}

export interface ColorItem {
  code: string;
  nameTr: string;
  nameEn: string;
  ral: string;
  hex: string;
}

export interface CompanyInfo {
  name: string;
  brandTag: string;
  founded: number;
  employees: string;
  factoryArea: string;
  aboutTr: string;
  certificatesTr: string;
  fax: string;
  catalogPages: number;
}

export interface CatalogData {
  meta: {
    title: string;
    subtitle: string;
    totalPages: number;
    totalProducts: number;
    totalCodes: number;
  };
  categories: Category[];
  products: Product[];
  pages: CatalogPage[];
  colorScale: ColorItem[];
  company: CompanyInfo;
}

export interface SavedCodeItem {
  code: string;
  altCode?: string;
  productId: string;
  productTitle: string;
  page: number;
  details: string;
  quantity: number;
}

export type TabKey = 'home' | 'search' | 'catalog' | 'saved' | 'about';
