import SwiftUI

struct Sailing {
    let departs = 1060  // Model: raw minutes, no formatting
    let capacity = 12
    private(set) var sold = 9

    mutating func book() {
        guard sold < capacity else { return }
        sold += 1
    }
}

@Observable final class SailingViewModel {
    private var sailing = Sailing()

    // ViewModel: turns facts into values ready to show
    var leaves: String { String(format: "%02d:%02d", sailing.departs / 60, sailing.departs % 60) }
    var seatsLeft: String { "\(sailing.capacity - sailing.sold) seats left" }
    var seatMap: [Bool] { (0..<sailing.capacity).map { $0 < sailing.sold } }

    func book() { sailing.book() }  // command: passed on to the Model
}

struct SailingView: View {
    @State private var viewModel = SailingViewModel()

    var body: some View {
        VStack(alignment: .leading) {
            Text(viewModel.leaves).font(.largeTitle)
            Text(viewModel.seatsLeft)  // binding: redraws when sold changes
            HStack {
                ForEach(viewModel.seatMap.indices, id: \.self) { seat in
                    Image(systemName: viewModel.seatMap[seat] ? "square.fill" : "square")
                }
            }
            Button("Book a seat", action: viewModel.book)  // View never touches Sailing
        }
    }
}
