import unittest
from decimal import Decimal
from funnel import conversion_counts

class FunnelTests(unittest.TestCase):
    def test_conversion(self):
        result = conversion_counts([("Entrada", 100), ("Qualificado", 40), ("Venda", 8)])
        self.assertEqual(result[1]["conversion_from_previous_pct"], Decimal("40.00"))
        self.assertEqual(result[2]["conversion_from_previous_pct"], Decimal("20.00"))
    def test_zero_denominator(self):
        self.assertIsNone(conversion_counts([("A", 0), ("B", 0)])[1]["conversion_from_previous_pct"])
    def test_invalid_count(self):
        for stages in [[("A", -1)], [("A", True)], [("A", 2), ("B", 3)]]:
            with self.subTest(stages=stages), self.assertRaises(ValueError):
                conversion_counts(stages)
    def test_duplicate_stage(self):
        with self.assertRaises(ValueError):
            conversion_counts([("A", 2), ("A", 1)])
    def test_empty(self):
        self.assertEqual(conversion_counts([]), [])
