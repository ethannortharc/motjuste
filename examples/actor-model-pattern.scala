import org.apache.pekko.actor.typed._
import org.apache.pekko.actor.typed.scaladsl.Behaviors

object Packer {
  final case class Pack(jars: Int)

  def apply(): Behavior[Pack] =
    Behaviors.supervise(packing(parcels = 0))
      .onFailure[IllegalStateException](SupervisorStrategy.restart) // a crash stays here; waiting mail is kept

  private def packing(parcels: Int): Behavior[Pack] =
    Behaviors.receiveMessage { msg =>
      if (msg.jars > 6) throw new IllegalStateException("crate too small")
      packing(parcels + 1)
    }
}

object Store {
  sealed trait Command
  final case class Take(jars: Int) extends Command
  final case class Add(jars: Int) extends Command

  def apply(jars: Int, packer: ActorRef[Packer.Pack]): Behavior[Command] =
    Behaviors.receiveMessage { // one message at a time, in mailbox order
      case Take(n) if n <= jars =>
        packer ! Packer.Pack(n) // send and move on, never wait
        apply(jars - n, packer) // private state for the next message
      case Take(_) => Behaviors.same
      case Add(n)  => apply(jars + n, packer)
    }
}

object HoneyIslands extends App {
  ActorSystem[Nothing](Behaviors.setup[Nothing] { ctx =>
    val packer = ctx.spawn(Packer(), "packer")
    val store = ctx.spawn(Store(jars = 12, packer), "store")
    store ! Store.Take(3)
    store ! Store.Take(2)
    store ! Store.Add(5)
    Behaviors.empty
  }, "honey-islands")
}
