from app import app, collect_all_sources

if __name__ == '__main__':
    with app.app_context():
        collect_all_sources()
