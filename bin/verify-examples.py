#!/usr/bin/env python3
"""Compile examples in isolated SML/NJ processes; never run an infinite loop."""
import pathlib
import re
import subprocess
import sys
root = pathlib.Path(__file__).resolve().parents[1]
cml = {"chan", "spawn", "select", "mailboxes", "ivars", "mvars"}
failed = []
for p in sorted((root / "examples").glob("*.sml")):
    code = p.read_text()
    prelude = ''
    if p.stem == "modules":
        prelude = 'CM.make "$/smlnj-lib.cm";\n'
    if p.stem in cml:
        prelude = 'CM.make "$cml/basis.cm";\nCM.make "$cml/cml.cm";\n'
    if p.stem == "inf":
        code = code.split("val _ = forever ()")[0]
    # The original mailbox example invokes a CML operation outside RunCML.
    if p.stem == "mailboxes":
        code = code.replace("val _ = main ();", "val _ = RunCML.doit (fn () => ignore (main ()), NONE);")
    # ivars/mvars define main but do not execute it, and illustrate expected Put exceptions.
    try:
        result = subprocess.run(["sml"], input=prelude + code + '\n;\nval _ = print "TOUR_TEST_DONE\\n";\n',
                text=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, timeout=30)
        ok = result.returncode == 0 and "TOUR_TEST_DONE" in result.stdout and not re.search(r"Error:|uncaught exception|\bError\b.*failed", result.stdout, re.I)
        print(("PASS" if ok else "FAIL"), p.name)
        if not ok:
            print(result.stdout)
            failed.append(p.name)
    except subprocess.TimeoutExpired:
        print("TIMEOUT", p.name)
        failed.append(p.name)
sys.exit(bool(failed))
