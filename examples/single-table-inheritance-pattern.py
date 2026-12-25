from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column

class Base(DeclarativeBase):
    pass

class Vessel(Base):
    __tablename__ = "vessels"  # the only table in the hierarchy
    id: Mapped[int] = mapped_column(primary_key=True)
    type: Mapped[str]  # discriminator: records each row's class
    name: Mapped[str]
    __mapper_args__ = {"polymorphic_on": "type", "polymorphic_abstract": True}

class Ferry(Vessel):  # no __tablename__: its columns join "vessels"
    cars: Mapped[int | None]  # nullable: other classes leave it null
    seats: Mapped[int | None]
    __mapper_args__ = {"polymorphic_identity": "Ferry"}

class Trawler(Vessel):
    hold: Mapped[int | None]
    nets: Mapped[int | None]
    __mapper_args__ = {"polymorphic_identity": "Trawler"}

class Tug(Vessel):
    pull: Mapped[int | None]
    winch: Mapped[int | None]
    __mapper_args__ = {"polymorphic_identity": "Tug"}

engine = create_engine("sqlite://")
Base.metadata.create_all(engine)

with Session(engine) as session:
    session.add(Ferry(id=1, name="Marlow", cars=48, seats=320))
    session.add(Tug(id=2, name="Bram", pull=62, winch=75))
    session.add(Trawler(id=3, name="Osprey", hold=90, nets=3))
    session.commit()

with Session(engine) as session:
    vessel = session.get(Vessel, 2)  # one SELECT, no join; type picks the class
    print(type(vessel).__name__, vessel.name)  # Tug Bram
