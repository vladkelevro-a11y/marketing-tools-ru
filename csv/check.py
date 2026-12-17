"""Проверка выгрузки без сетевых запросов. Python 3.9+."""
from decimal import Decimal, InvalidOperation
import argparse
import csv
import json
import sys

FIELDS = ("sku", "category", "attribute", "value", "unit")
UNITS = {"вт": ("Вт", 1), "квт": ("Вт", 1000), "мм": ("мм", 1),
         "см": ("мм", 10), "м": ("мм", 1000), "г": ("г", 1), "кг": ("г", 1000)}

def review(handle):
    rows = csv.DictReader(handle, delimiter=";", strict=True)
    if tuple(rows.fieldnames or ()) != FIELDS:
        raise ValueError("Ожидаются поля " + ";".join(FIELDS))
    flags = []
    groups = {}
    pairs = {}
    for raw in rows:
        n = rows.line_num
        if None in raw or any(not (x or "").strip() for x in raw.values()):
            flags.append([n, "Неполная запись или лишнее поле"])
            continue
        sku, cat, prop, field, unit = (raw[k].strip() for k in FIELDS)
        try:
            value = Decimal(field.replace(",", "."))
            if not value.is_finite() or abs(value.adjusted()) > 20 or len(value.as_tuple().digits) > 18:
                raise InvalidOperation()
        except InvalidOperation:
            flags.append([n, "Проверьте числовое значение"])
            continue
        u = unit.casefold()
        if u not in UNITS:
            flags.append([n, "Единица не поддерживается"])
            continue
        base, factor = UNITS[u]
        val = value * factor
        group = cat.casefold(), prop.casefold()
        if group in groups:
            initial, original = groups[group]
            if initial != base:
                flags.append([n, "Несовместимые единицы для одного свойства"])
            elif original != u:
                flags.append([n, "Смешаны единицы. После приведения " + format(val, "f") + " " + base])
        else:
            groups[group] = (base, u)
        key = (sku,) + group
        if key in pairs:
            old, oldunit = pairs[key]
            flags.append([n, "Повтор свойства" if (old, oldunit) == (val, base) else "Разные значения одного свойства артикула"])
        else:
            pairs[key] = (val, base)
    if rows.line_num <= 1:
        raise ValueError("Нет строк данных")
    return {"lines_for_review": len(set(n for n, _ in flags)), "observations": flags}

def main():
    args = argparse.ArgumentParser(description="Проверка числовых свойств товаров")
    args.add_argument("path")
    path = args.parse_args().path
    try:
        with open(path, encoding="utf-8-sig", newline="") as handle:
            result = review(handle)
    except (OSError, ValueError, csv.Error):
        print("Проверьте файл. Нужен UTF-8 CSV с заголовком sku;category;attribute;value;unit и строками данных.", file=sys.stderr)
        return 2
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return int(bool(result["observations"]))

if __name__ == "__main__":
    raise SystemExit(main())
