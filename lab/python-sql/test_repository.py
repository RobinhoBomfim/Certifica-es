import sqlite3
import unittest
from repository import init_db, list_products

class RepositoryTests(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        init_db(self.db)
        self.db.executemany("INSERT INTO organizations VALUES (?)", [("one",), ("two",)])
        self.db.executemany("INSERT INTO products VALUES (?, ?, ?)", [("one", "a", "A"), ("two", "b", "B"), ("two", "a", "Other A")])
    def tearDown(self):
        self.db.close()
    def test_scoped_read(self):
        self.assertEqual(list_products(self.db, "one"), [("a", "A")])
        self.assertEqual(list_products(self.db, "two"), [("a", "Other A"), ("b", "B")])
    def test_no_context(self):
        with self.assertRaises(ValueError):
            list_products(self.db, "")
    def test_parameterized_query(self):
        self.assertEqual(list_products(self.db, "' OR 1=1 --"), [])
    def test_cross_organization_reference(self):
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("INSERT INTO order_items VALUES (?, ?, ?, ?)", ("one", "item", "b", 1))
    def test_same_product_id_in_two_organizations(self):
        self.db.execute("INSERT INTO order_items VALUES (?, ?, ?, ?)", ("one", "item", "a", 1))
        self.db.execute("INSERT INTO order_items VALUES (?, ?, ?, ?)", ("two", "item", "a", 1))
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM order_items").fetchone()[0], 2)
