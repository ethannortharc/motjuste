data class OrderState(val buns: Int = 0) {
    val totalCents get() = buns * 250
    val giftBox get() = buns >= 3
}

// Intent: everything a guest can want, as data
sealed interface OrderIntent {
    data object AddBun : OrderIntent
    data object RemoveBun : OrderIntent
}

// Model: old state + intent = new state, nothing is mutated
fun reduce(state: OrderState, intent: OrderIntent): OrderState = when (intent) {
    OrderIntent.AddBun -> state.copy(buns = state.buns + 1)
    OrderIntent.RemoveBun -> state.copy(buns = (state.buns - 1).coerceAtLeast(0))
}

class OrderViewModel : ViewModel() {
    private val _state = MutableStateFlow(OrderState(buns = 2))
    val state: StateFlow<OrderState> = _state.asStateFlow()

    // The only way in
    fun accept(intent: OrderIntent) = _state.update { reduce(it, intent) }
}

// View: draws the state, sends intents, decides nothing
@Composable
fun OrderScreen(state: OrderState, onIntent: (OrderIntent) -> Unit) = Column {
    Text("Plum buns: ${state.buns}")
    Text("Total: €%.2f".format(state.totalCents / 100.0))
    Text(if (state.giftBox) "Gift box included" else "No gift box yet")
    Button(onClick = { onIntent(OrderIntent.RemoveBun) }) { Text("−") }
    Button(onClick = { onIntent(OrderIntent.AddBun) }) { Text("+") }
}

@Composable
fun OrderRoute(model: OrderViewModel = viewModel()) {
    val state by model.state.collectAsStateWithLifecycle()
    OrderScreen(state, model::accept) // closes the circle: state down, intents up
}
