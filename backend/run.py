"""Start the backend:  python run.py"""
import sys

import uvicorn

from app.config import load_config

if __name__ == "__main__":
    config = load_config()
    uvicorn.run(
        "app.main:build", factory=True, host="0.0.0.0", port=config.port,
        reload="--reload" in sys.argv,
        proxy_headers=config.trust_proxy, forwarded_allow_ips="*" if config.trust_proxy else None,
    )
