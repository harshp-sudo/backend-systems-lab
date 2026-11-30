"""Requested PDF folders reference verified canonical bytes without replacing history."""
from pathlib import Path
import tempfile
import unittest
from tools.verification.outputs import publish_pdfs
from tools.verification.baseline import sha256

class OutputTests(unittest.TestCase):
    def test_consumers_share_verified_pdf_and_existing_historical_names_survive(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp);source=root/'canonical.pdf';source.write_bytes(b'%PDF already verified fixture')
            out=root/'exports';out.mkdir();historical=out/'light-topic.pdf';historical.write_bytes(b'historical frozen output')
            row={'jobKey':'a'*64,'subject':'topic','checkId':'lesson.print.light','artifacts':[{'path':str(source),'type':'application/pdf','sha256':sha256(source.read_bytes())}]}
            first=publish_pdfs(out,[row]);second=publish_pdfs(out,[row])
            self.assertEqual(first,second);self.assertTrue(Path(first[0]['outputLink']).samefile(source))
            self.assertEqual(historical.read_bytes(),b'historical frozen output');self.assertEqual(len(list(out.glob('*.pdf'))),2)
            source.write_bytes(b'corrupt')
            with self.assertRaisesRegex(ValueError,'corrupt'):publish_pdfs(out,[row])
    def test_never_replace_an_unrelated_conflicting_output(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp);source=root/'canonical.pdf';source.write_bytes(b'%PDF')
            row={'jobKey':'a'*64,'subject':'topic','checkId':'lesson.print.light','artifacts':[{'path':str(source),'type':'application/pdf','sha256':sha256(source.read_bytes())}]}
            out=root/'exports';out.mkdir();target=out/('lesson-print-light-topic-'+'a'*64+'.pdf');target.write_bytes(b'user file')
            with self.assertRaisesRegex(ValueError,'Conflicting'):publish_pdfs(out,[row])
            self.assertEqual(target.read_bytes(),b'user file')

if __name__=='__main__':unittest.main()
