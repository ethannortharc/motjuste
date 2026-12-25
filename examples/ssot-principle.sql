create table crossing (
  no       int  primary key,
  origin   text not null,
  dest     text not null,
  departs  time not null   -- the only column anywhere that stores a departure time
);

create table ticket (
  id           int  primary key,
  crossing_no  int  not null references crossing (no),  -- points to the crossing, keeps no time of its own
  phone        text not null,
  adults       int  not null
);

-- Every other representation is derived from crossing.departs when it is read.
create view quay_board as
  select no, dest, departs
  from crossing;

create view printed_ticket as
  select t.id, c.origin, c.dest, c.departs, t.adults
  from ticket t
  join crossing c on c.no = t.crossing_no;

create view text_message as
  select t.phone,
         format('Your boat to %s leaves at %s today.',
                c.dest, to_char(c.departs, 'HH24:MI')) as body
  from ticket t
  join crossing c on c.no = t.crossing_no;

-- One write; the board, the tickets and the messages all say 18:10 on their next read.
update crossing set departs = '18:10' where no = 7;
