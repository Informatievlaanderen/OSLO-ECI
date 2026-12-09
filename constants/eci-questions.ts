import type { Principle } from '~/types/eci'

/**
 * Configuratie van de 7 ECI-principes en hun vragen,
 * zoals gedefinieerd in het ECI conformiteitsraamwerk.
 */

export const PRINCIPLES: Principle[] = [
  {
    id: 'identificatoren',
    title: 'Stabiele unieke uitwisselbare identificatoren',
    weight: 10,
    explanation:
      'Identificatoren zijn nodig om elk element te kunnen opvragen, ongeacht de tijd, technologie of opslag van het element. Hierdoor moet er geen deduplicatie, migratie, en synchronisatie telkens gebeuren van de data, aangezien er steeds naar de bron kan gegaan worden om meer informatie op te vragen. Identificatoren zijn enkel nodig voor significante elementen, bijvoorbeeld: een adres, een gebouw, een onderneming, een persoon, etc.',
    example:
      'Een ID van het Gebouw- en Adresregister die een adres identificeert (uniek), doorheen de tijd, technologie, opslag, etc. steeds dezelfde blijft (stabiel). Deze ID kan elders publiek gebruikt worden (uitwisselbaar) waardoor men steeds naar hetzelfde adres kan gaan. Bij het Gebouw- en Adresregister is een ID een URI op data.vlaanderen.be waardoor deze steeds kan omgezet worden naar de informatie van een gebouw of adres door de URI te resolven.',
    questions: [
      {
        id: 'identificatoren-1',
        text: 'Heeft elk significant element een identificator?',
      },
      {
        id: 'identificatoren-2',
        text: 'Is deze identificator stabiel doorheen de tijd en systemen?',
      },
      {
        id: 'identificatoren-3',
        text: 'Identificeert deze identificator exact één element?',
      },
      {
        id: 'identificatoren-4',
        text: 'Kan dezelfde identificator gebruikt worden door andere organisaties en systemen?',
      },
      {
        id: 'identificatoren-5',
        text: 'Worden bestaande identificatoren uit authentieke gegevensbronnen hergebruikt waar mogelijk?',
      },
      {
        id: 'identificatoren-6',
        text: 'Is de identificator resolveerbaar naar de effectieve data, zoals een URI?',
      },
    ],
  },
  {
    id: 'betekenis',
    title: 'Expliciete betekenis',
    weight: 25,
    explanation:
      'Data moet zo beschreven worden dat hun betekenis voor iedereen duidelijk is, zonder kennis van een specifieke toepassing, technologie of organisatie. De betekenis van data mag niet afgeleid moeten worden uit technische implementaties, naamgeving, posities, afkortingen of veronderstellingen, de betekenis moet expliciet zijn in plaats van impliciet om foute interpretaties bij de verwerking te vermijden. Alle klassen, eigenschappen en relaties worden expliciet beschreven in een datamodel, zodat verschillende organisaties dezelfde gegevens op dezelfde manier kunnen interpreteren.',
    example:
      'De klasse Persoon met een attribuut voornaam in het datamodel geeft aan dat dit \'de naam van een persoon is die bij de geboorte gegeven wordt\'. Hierdoor is het duidelijk dat bij de integratie van deze data hier niet de familienaam zal staan, zeker bij voornamen en familienamen die door elkaar gebruikt kunnen worden: \'Claus\' kan zowel als voornaam of achternaam gebruikt worden.',
    questions: [
      {
        id: 'betekenis-1',
        text: 'Is er een gedocumenteerd datamodel gepubliceerd?',
      },
      {
        id: 'betekenis-2',
        text: 'Zijn alle klassen, attributen, en relaties van het datamodel aanwezig in de data met correcte labels?',
      },
      {
        id: 'betekenis-3',
        text: 'Hebben alle klassen, attributen, en relaties van de data een duidelijke en correcte definitie?',
      },
      {
        id: 'betekenis-4',
        text: 'Kan de data geïnterpreteerd worden door een andere partij enkel op basis van het datamodel, zonder impliciete assumpties te maken?',
      },
    ],
  },
  {
    id: 'eenduidigheid',
    title: 'Eenduidigheid',
    weight: 20,
    explanation:
      'Elke partij moet de data op dezelfde manier interpreteren, er moet eenduidigheid zijn over gebruikte codes, kardinaliteiten van attributen (verplicht, optioneel, meervoudig). Daarnaast moeten de klassen, attributen, en relaties gebruikt worden zoals voorgeschreven in het datamodel zodat er geen klasse voor een andere toepassing is gebruikt dan waarvoor ze is bedoeld.',
    example:
      'De klasse Persoon heeft volgens het datamodel Volledig een attribuut achternaam dat maar 1x mag voorkomen en een attribuut geslacht met waarde V waarbij de betekenis van de waarde V (code) overeenkomt met Vrouwelijke geslacht.',
    questions: [
      {
        id: 'eenduidigheid-1',
        text: 'Worden codelijsten toegepast bij een attribuut dat een beperkt aantal waarden kan aannemen?',
      },
      {
        id: 'eenduidigheid-2',
        text: 'Worden de toegelaten waarden inclusief hun bijhorende betekenis van een codelijst gedocumenteerd en gepubliceerd?',
      },
      {
        id: 'eenduidigheid-3',
        text: 'Is voor alle relaties en attributen duidelijk of deze verplicht, optioneel, of meervoudig zijn?',
      },
      {
        id: 'eenduidigheid-4',
        text: 'Worden de klassen, attributen en relaties gebruikt volgens hun bijhorende definitie?',
      },
    ],
  },
  {
    id: 'standaarden',
    title: 'Toepassen van standaarden',
    weight: 15,
    explanation:
      'Het hergebruik van bestaande standaarden bevordert interoperabiliteit en voorkomt dat verschillende partijen dezelfde klassen, attributen, relaties, etc. op een andere manier modelleren. Bestaande OSLO-applicatieprofielen, vocabularia, codelijsten, identificatoren en andere erkende (externe) standaarden krijgen steeds voorrang op het definiëren van iets nieuws.',
    example:
      'De klasse Registratie in het kader van het registreren van voertuigen, is niet specifiek voor één implementatie. Andere standaarden die informatie over voertuigregistraties willen uitwisselen, kunnen deze klasse hergebruiken indien ze voldoende generiek is gemaakt. De eigenaar van het voertuig bij de klasse Registratie kan voorgesteld worden door de klasse Persoon of Organisatie uit een andere standaard.',
    questions: [
      {
        id: 'standaarden-1',
        text: 'Werden bestaande klassen, attributen, relaties, en codelijsten volledig hergebruikt wanneer deze reeds beschikbaar zijn in OSLO of andere relevante (externe) standaarden, in plaats van een nieuwe variant te definiëren?',
      },
      {
        id: 'standaarden-2',
        text: 'Zijn nieuw gedefinieerde klassen, attributen, relaties, en codelijsten voldoende generiek opgevat, zodat ze ook buiten deze implementatie hergebruikt kunnen worden?',
      },
    ],
  },
  {
    id: 'toepasbaarheid',
    title: 'Brede toepasbaarheid',
    weight: 10,
    explanation:
      'Een datamodel moet bruikbaar zijn voor meer dan de oorspronkelijk toepassing. Het moet flexibel zijn zodat nieuwe use cases geen nieuwe dataproducten vereisen maar slechts een uitbreiding zonder bestaande afnemers te gaan moeten migreren. Het moet dus backwards-compatible blijven.',
    example:
      'Gebruik de klasse Agent om een persoon, organisatie, etc. voor te stellen in het datamodel die een actie heeft uitgevoerd. Het datamodel geeft ook aan dat Agent de superklasse is van de klassen Persoon en Organisatie. Indien eerst enkel personen acties kunnen uitvoeren maar later ook organisaties, dan breekt het datamodel bestaande implementaties niet (backwards-compatible), omdat Agent een generieke voorstelling is van iets of iemand die de actie heeft uitgevoerd. Dit is dan best ook aangegeven in een datavoorbeeld (de Agent kan een Persoon of Organisatie zijn) en gedocumenteerd als een modelleringskeuze in het modelleringsrapport.',
    questions: [
      {
        id: 'toepasbaarheid-1',
        text: 'Zijn de use cases die aanleiding gaven tot het datamodel gedocumenteerd en gepubliceerd?',
      },
      {
        id: 'toepasbaarheid-2',
        text: 'Zijn datavoorbeelden gepubliceerd die aantonen hoe het datamodel gebruikt kan worden?',
      },
      {
        id: 'toepasbaarheid-3',
        text: 'Zijn de keuzes die tijdens het opstellen van het datamodel gemaakt zijn, gedocumenteerd (modelleringsrapport)?',
      },
    ],
  },
  {
    id: 'evolueerbaarheid',
    title: 'Evolueerbaarheid',
    weight: 5,
    explanation:
      'Een datamodel moet beheerd worden zodat wijzigingen gecontroleerd gebeuren, eigenaarschap duidelijk is en afnemers weten welke versie van toepassing is. Hierdoor kan het model op lange termijn betrouwbaar gebruikt en verder ontwikkeld worden. Een beheerder of eigenaar zorgt ervoor dat het model kan evolueren.',
    example:
      'Een implementatiemodel heeft een nieuw attribuut nodig bij een klasse. De beheerder coördineert de aanvraag zodat de nood hiervan effectief ingevuld kan worden, waardoor een nieuwe versie van het datamodel is gepubliceerd en geïmplementeerd.',
    questions: [
      {
        id: 'evolueerbaarheid-1',
        text: 'Is er een duidelijke beheerder of eigenaar van het datamodel?',
      },
      {
        id: 'evolueerbaarheid-2',
        text: 'Is een proces vastgelegd voor het voorstellen, beoordelen en goedkeuren van wijzigingen?',
      },
      {
        id: 'evolueerbaarheid-3',
        text: 'Worden versies van het datamodel beheerd en gepubliceerd?',
      },
      {
        id: 'evolueerbaarheid-4',
        text: 'Kan het datamodel uitgebreid worden voor nieuwe use cases zonder bestaande implementaties aan te passen (backwards-compatible)?',
      },
    ],
  },
  {
    id: 'consistentie',
    title: 'Consistentie',
    weight: 15,
    explanation:
      'De verschillende implementaties (APIs, dumps, databanken, eventstromen, etc.) van een datamodel moeten dit model op een consistente manier toepassen. Hierdoor kunnen gegevens uit verschillende bronnen gecombineerd, vergeleken en uitgewisseld worden zonder bijkomende interpretatie of vertaalslagen.',
    example:
      'Een JSON output van een API is gevalideerd tegen het datamodel op basis van de OpenAPI specificatie om te verifiëren dat de correcte klassen, attributen, kardinaliteiten etc. door de implementatie zijn toegepast.',
    questions: [
      {
        id: 'consistentie-1',
        text: 'Is de implementatie gevalideerd tegen het datamodel?',
      },
      {
        id: 'consistentie-2',
        text: 'Gebruikt de implementatie dezelfde klassen, attributen en relaties voor dezelfde betekenis?',
      },
      {
        id: 'consistentie-3',
        text: 'Gebruikt de implementatie dezelfde codelijsten, identificatoren en afspraken als andere implementaties van dezelfde informatie?',
      },
      {
        id: 'consistentie-4',
        text: 'Leveren verschillende implementaties voor dezelfde informatie dezelfde interpretatie op?',
      },
    ],
  },
]
