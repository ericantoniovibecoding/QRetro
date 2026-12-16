import unittest

from GeneradorQR.app import ROOT, app


class QRetroTests(unittest.TestCase):
    def setUp(self):
        self.client = app.test_client()

    def test_pages(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        for asset in ("app.js", "style.css", "qretro.svg"):
            self.assertIn(f"./assets/{asset}", html)
            self.assertTrue((ROOT / "assets" / asset).is_file())
        self.assertTrue((ROOT / "assets/vendor/qrcodegen.js").is_file())
        self.assertNotIn("{%", html)

    def test_flask(self):
        with self.client.get("/") as page:
            self.assertEqual(page.data, (ROOT / "index.html").read_bytes())
        with self.client.get("/assets/encoder.js") as encoder:
            self.assertEqual(encoder.data, (ROOT / "GeneradorQR/encoder.js").read_bytes())

    def test_documentation(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn('href="./documentacion.html"', html)
        with self.client.get("/documentacion.html") as page:
            self.assertEqual(page.status_code, 200)
            self.assertEqual(page.data, (ROOT / "documentacion.html").read_bytes())
            self.assertIn(b'href="./"', page.data)
        for asset in ("theme.js", "documentacion.css", "ejemplo.svg"):
            with self.client.get("/assets/" + asset) as response:
                self.assertEqual(response.status_code, 200)

    def test_matrix(self):
        for text in ("https://ejemplo.com", "¡Hola! 🌍", "a" * 2300):
            with self.subTest(text=text[:20]):
                response = self.client.post("/qr", data={"datos": text})
                self.assertEqual(response.status_code, 200)
                rows = response.get_json()
                self.assertGreaterEqual(len(rows), 21)
                self.assertTrue(all(len(row) == len(rows) for row in rows))
                self.assertTrue(all(type(cell) is bool for row in rows for cell in row))

    def test_invalid_input(self):
        for data in ({}, {"datos": "   "}, {"datos": "é" * 1151}):
            self.assertEqual(self.client.post("/qr", data=data).status_code, 400)


if __name__ == "__main__":
    unittest.main()
