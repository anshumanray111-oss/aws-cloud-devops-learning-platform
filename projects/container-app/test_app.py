import unittest
from app import response_for

class AppTest(unittest.TestCase):
    def test_health(self):
        self.assertEqual(response_for("/health"), (200, {"status": "ok"}))
    def test_root(self):
        status, data = response_for("/")
        self.assertEqual(status, 200)
        self.assertIn("portfolio", data["message"])
    def test_missing(self):
        self.assertEqual(response_for("/missing"), (404, {"error": "not found"}))
