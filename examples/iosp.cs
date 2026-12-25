using System;
using System.Collections.Generic;
using System.Globalization;

public record Rider(int Zone, int Age);
public record Seat(int Number, bool Free);

public static class TicketDesk
{
    // Integration: only calls, no condition, loop or calculation
    public static string SellTicket(Rider rider, IReadOnlyList<Seat> seats)
    {
        var fare = QuoteFare(rider);
        return IssuePass(seats, fare);
    }

    // Integration
    static decimal QuoteFare(Rider rider)
    {
        var baseFare = ZoneFare(rider.Zone);
        return ChildFare(baseFare, rider.Age);
    }

    // Integration
    static string IssuePass(IReadOnlyList<Seat> seats, decimal fare)
    {
        var seat = PickSeat(seats);
        return FormatPass(seat, fare);
    }

    // Operations: only logic, no call to another function of this codebase
    public static decimal ZoneFare(int zone) => zone * 2.40m;
    public static decimal ChildFare(decimal baseFare, int age) => age < 12 ? baseFare / 2 : baseFare;
    public static int PickSeat(IReadOnlyList<Seat> seats)
    {
        foreach (var seat in seats)
            if (seat.Free) return seat.Number;
        throw new InvalidOperationException("No free seat");
    }
    public static string FormatPass(int seat, decimal fare) =>
        seat + " · " + fare.ToString("0.00", CultureInfo.InvariantCulture);
}
