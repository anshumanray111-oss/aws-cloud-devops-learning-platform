import unittest
from inventory import report

class InventoryTest(unittest.TestCase):
    def test_candidate(self):
        r=report([{"id":"demo","state":"stopped","owner":"lab"}])
        self.assertEqual(r["review_candidates"][0]["id"],"demo")
    def test_unknown(self):
        self.assertEqual(report([{"id":"shared","state":"stopped"}])["review_candidates"],[])
    def test_running(self):
        self.assertEqual(report([{"id":"a","state":"running","owner":"lab"}])["review_candidates"],[])
    def test_invalid(self):
        with self.assertRaises(ValueError):
            report({})
