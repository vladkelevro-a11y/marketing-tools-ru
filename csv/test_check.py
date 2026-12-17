"""Учебные проверки числовых свойств. Запуск из каталога проекта python3 -B csv/test_check.py"""
from io import StringIO
from pathlib import Path
import unittest
from check import review

HERE = Path(__file__).parent
def report(body):
    return review(StringIO("sku;category;attribute;value;unit\n" + body))

class Catalog(unittest.TestCase):
    def test_ok(self):
        with (HERE / "ok.csv").open(encoding="utf-8-sig") as file:
            self.assertEqual(review(file)["observations"], [])

    def test_bad_sample(self):
        with (HERE / "sample.csv").open(encoding="utf-8-sig") as file:
            self.assertEqual([n for n, _ in review(file)["observations"]], [3, 4, 5])

    def test_same_in_watts(self):
        r = report("A;К;P;100;Вт\nA;К;P;0,1;кВт")
        self.assertEqual(r["lines_for_review"], 1)
        self.assertIn("100.0 Вт", r["observations"][0][1])
        self.assertEqual(r["observations"][1][1], "Повтор свойства")

    def test_mismatch(self):
        r = report("A;К;P;100;Вт\nA;К;P;150;Вт")
        self.assertIn("Разные значения", r["observations"][0][1])

    def test_category(self):
        r = report("A;Одна;Вес;500;г\nB;Другая;Вес;1;кг")
        self.assertEqual(r["observations"], [])

    def test_incompatible(self):
        r = report("A;К;Ширина;10;см\nB;К;Ширина;20;кг")
        self.assertIn("Несовместимые", r["observations"][0][1])

    def test_number(self):
        for bad in ("NaN", "?", "Infinity", "1e100000", ""):
            self.assertEqual(report("A;К;Размер;" + bad + ";мм")["lines_for_review"], 1)

    def test_unit(self):
        self.assertIn("не поддерживается", report("A;К;P;7;шт")["observations"][0][1])

    def test_header(self):
        with self.assertRaises(ValueError):
            review(StringIO("wrong;fields\nA;B\n"))
        with self.assertRaises(ValueError):
            report("")

if __name__ == "__main__":
    unittest.main()
