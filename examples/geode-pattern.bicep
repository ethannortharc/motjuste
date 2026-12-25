param regions array = ['westus2', 'brazilsouth', 'spaincentral', 'southafricanorth', 'southeastasia', 'australiaeast']

resource games 'Microsoft.DocumentDB/databaseAccounts@2024-05-15' = {
  name: 'slowknight-games'
  location: regions[0]
  properties: {
    databaseAccountOfferType: 'Standard'
    enableMultipleWriteLocations: true // a move can be written in any region
    locations: [for (region, i) in regions: { locationName: region, failoverPriority: i }] // and is copied to all of them
  }
}

module node './chess-node.bicep' = [for region in regions: { // the same service, once per region
  name: 'node-${region}'
  params: { region: region, gamesAccount: games.name }
}]

resource door 'Microsoft.Cdn/profiles@2024-02-01' = {
  name: 'slowknight-door'
  location: 'global'
  sku: { name: 'Standard_AzureFrontDoor' }
}

resource nodes 'Microsoft.Cdn/profiles/originGroups@2024-02-01' = {
  parent: door
  name: 'nodes'
  properties: {
    healthProbeSettings: { probePath: '/health', probeProtocol: 'Https', probeRequestType: 'GET', probeIntervalInSeconds: 30 }
    loadBalancingSettings: { sampleSize: 4, successfulSamplesRequired: 3, additionalLatencyInMilliseconds: 0 } // lowest latency wins
  }
}

resource origins 'Microsoft.Cdn/profiles/originGroups/origins@2024-02-01' = [for (region, i) in regions: {
  parent: nodes
  name: region
  properties: { hostName: node[i].outputs.host, originHostHeader: node[i].outputs.host, priority: 1, weight: 100 } // all equal, no primary
}]
