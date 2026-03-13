class MenuGeopolitica extends BaseMenuFases {
    constructor() {
        super("menuGeopolitica", "GEOPOLÍTICA", "QuizGeopolitica1", "QuizGeopolitica2", "QuizGeopolitica3", 1)
    }
}

class MenuEspacoUrbano extends BaseMenuFases {
    constructor() {
        super("menuEspacoUrbano", "ESPAÇO URBANO", "EmDesenvolvimento", "EmDesenvolvimento", "EmDesenvolvimento")
    }
}

class MenuGeoFisica extends BaseMenuFases {
    constructor() {
        super("menuGeoFisica", "GEOFÍSICA", "QuizGeoFisica1", "QuizGeoFisica3")
    }
}

class MenuAgricultura extends BaseMenuFases {
    constructor() {
        super("menuAgricultura", "AGRICULTURA", "EmDesenvolvimento", "EmDesenvolvimento", "EmDesenvolvimento")
    }
}

class MenuIndustria extends BaseMenuFases {
    constructor() {
        super("menuIndustria", "INDÚSTRIA", "EmDesenvolvimento", "EmDesenvolvimento", "EmDesenvolvimento")
    }
}

class MenuMeioAmbiente extends BaseMenuFases {
    constructor() {
        super("menuMeioAmbiente", "MEIO AMBIENTE", "EmDesenvolvimento", "EmDesenvolvimento", "EmDesenvolvimento")
    }
}