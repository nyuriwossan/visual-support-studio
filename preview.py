"""Serve only static app files, both at root and at the Pages project path."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from os import chdir
chdir(Path(__file__).parent/'app')
class Handler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        return super().translate_path(path.removeprefix('/visual-support-studio/'))
    def list_directory(self, path):
        self.send_error(404)
ThreadingHTTPServer(('0.0.0.0',3000),Handler).serve_forever()
