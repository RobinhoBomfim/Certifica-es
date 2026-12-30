PRAGMA foreign_keys = ON;
CREATE TABLE organizations (
  id TEXT PRIMARY KEY
);
CREATE TABLE products (
  organization_id TEXT NOT NULL REFERENCES organizations(id),
  id TEXT NOT NULL,
  name TEXT NOT NULL,
  PRIMARY KEY (organization_id, id)
);
CREATE TABLE order_items (
  organization_id TEXT NOT NULL,
  id TEXT NOT NULL,
  product_id TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  PRIMARY KEY (organization_id, id),
  FOREIGN KEY (organization_id, product_id)
    REFERENCES products (organization_id, id)
);
