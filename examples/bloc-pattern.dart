import 'package:bloc/bloc.dart';

class SeatTapped {
  const SeatTapped(this.seat);
  final String seat;
}

class SeatState {
  const SeatState({required this.free, this.held});
  final Set<String> free;
  final String? held;
}

class SeatBloc extends Bloc<SeatTapped, SeatState> {
  SeatBloc(Set<String> free) : super(SeatState(free: free)) {
    // Events come in here; the rules live nowhere else.
    on<SeatTapped>((event, emit) {
      final seat = event.seat;
      if (seat == state.held) {
        emit(SeatState(free: {...state.free, seat}));
      } else if (state.held == null && state.free.contains(seat)) {
        // A new state goes out to every listener.
        emit(SeatState(free: state.free.difference({seat}), held: seat));
      }
    });
  }
}

Future<void> main() async {
  final bloc = SeatBloc({'7A', '7D', '8B', '8C'});

  // Listeners only read the state they are given.
  bloc.stream.listen((s) => print('${s.free.length} seats left'));
  bloc.stream.listen(
      (s) => print(s.held == null ? 'Pick a seat' : 'Pay for ${s.held}'));

  // The screen reports what happened; it changes no data itself.
  bloc.add(const SeatTapped('7A'));
  await bloc.stream.first;
  await bloc.close();
}
