import { ComparisonMode, ProductCalculated } from './product';

export interface ComparisonRecord {
  id: string;
  createdAt: string;
  comparisonType: ComparisonMode;
  items: ProductCalculated[];
}

export interface ComparisonRow {
  id: string;
  created_at: string;
  comparison_type: ComparisonMode;
  items_json: string;
}
