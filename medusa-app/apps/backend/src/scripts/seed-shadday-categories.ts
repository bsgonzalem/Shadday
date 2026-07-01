import { ExecArgs } from "@medusajs/framework/types"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import { createProductCategoriesWorkflow } from "@medusajs/medusa/core-flows"

export default async function seedShaddayCategories({ container }: ExecArgs) {
    console.log("Creando categorías de Shadday...")

    const mainCategories = getShaddayCategories()

    const query = container.resolve(ContainerRegistrationKeys.QUERY)

    const { data: existingCategories } = await query.graph({
        entity: "product_category",
        fields: ["id", "handle"],
    })

    const categoryGroups = [
        {
            parentHandle: "productos-naturales",
            getSubCategories: getNaturalSubCategories,
        },
        {
            parentHandle: "aromas-y-esencias",
            getSubCategories: getSmellSubCategories,
        },
        {
            parentHandle: "productos-esotericos",
            getSubCategories: getEsotericSubCategories,
        },
        {
            parentHandle: "productos-catolicos",
            getSubCategories: getCatholicSubCategories,
        },
    ]

    const subCategories = categoryGroups.flatMap((group) => {
        const parentCategory = existingCategories.find(
            (category) => category.handle === group.parentHandle
        )

        if (!parentCategory) {
            console.log(`No existe la categoría padre: ${group.parentHandle}`)
            return []
        }

        return group.getSubCategories(parentCategory.id)
    })

    const allCategories = [...mainCategories, ...subCategories]

    const existingHandles = new Set(
        existingCategories.map((category) => category.handle)
    )

    const categoriesToCreate = allCategories.filter(
        (category) => !existingHandles.has(category.handle)
    )

    if (categoriesToCreate.length === 0) {
        console.log("No hay categorías nuevas por crear.")
        return
    }

    await createProductCategoriesWorkflow(container).run({
        input: {
            product_categories: categoriesToCreate,
        },
    })

    console.log("Categorías creadas correctamente.")
}

function getShaddayCategories() {
    return [
        {
            name: "Productos Naturales",
            handle: "productos-naturales",
            description:
                "Productos naturales, vitaminas, suplementos y alternativas para promover el bienestar integral.",
            is_active: true,
            is_internal: false,
            rank: 0,
        },
        {
            name: "Aromas y Esencias",
            handle: "aromas-y-esencias",
            description:
                "Inciensos, esencias, velas aromáticas y accesorios diseñados para armonizar y ambientar tus espacios.",
            is_active: true,
            is_internal: false,
            rank: 1,
        },
        {
            name: "Productos Esotéricos",
            handle: "productos-esotericos",
            description:
                "Amuletos, cuarzos, figuras espirituales y artículos relacionados con la protección, la energía y el crecimiento espiritual.",
            is_active: true,
            is_internal: false,
            rank: 2,
        },
        {
            name: "Productos Católicos",
            handle: "productos-catolicos",
            description:
                "Imágenes religiosas, rosarios, medallas y artículos de devoción para acompañar la fe y la vida espiritual.",
            is_active: true,
            is_internal: false,
            rank: 3,
        },
    ]
}

function getNaturalSubCategories(parentId: string) {
    return [
        {
            name: "Vitaminas y Minerales",
            handle: "vitaminas-y-minerales",
            description:
                "Vitaminas, minerales y complementos nutricionales para apoyar las funciones esenciales del organismo.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 0,
        },
        {
            name: "Energía y Vitalidad",
            handle: "energia-y-vitalidad",
            description:
                "Productos formulados para favorecer la energía, el rendimiento físico y el bienestar diario.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 1,
        },
        {
            name: "Deporte y Nutrición",
            handle: "deporte-y-nutricion",
            description:
                "Suplementos y productos orientados a la actividad física, la recuperación y la nutrición deportiva.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 2,
        },
        {
            name: "Digestión y Detox",
            handle: "digestion-y-detox",
            description:
                "Productos naturales que contribuyen al bienestar digestivo y a los procesos naturales de depuración del organismo.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 3,
        },
        {
            name: "Sueño y Relajación",
            handle: "sueno-y-relajacion",
            description:
                "Alternativas naturales para promover el descanso, la relajación y el equilibrio emocional.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 4,
        },
        {
            name: "Articulaciones y Movilidad",
            handle: "articulaciones-y-movilidad",
            description:
                "Productos diseñados para apoyar la salud articular, ósea y la movilidad física.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 5,
        },
        {
            name: "Belleza, Piel y Cabello",
            handle: "belleza-piel-y-cabello",
            description:
                "Suplementos y productos enfocados en el cuidado de la piel, el cabello y la apariencia saludable.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 6,
        },
        {
            name: "Fitoterapéuticos y Cuidado Natural",
            handle: "fitoterapeuticos-y-cuidado-natural",
            description:
                "Productos elaborados a base de extractos naturales, plantas y componentes tradicionales para el cuidado integral.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 7,
        },
    ]
}

function getSmellSubCategories(parentId: string) {
    return [
        {
            name: "Inciensos",
            handle: "inciensos",
            description:
                "Variedad de inciensos para aromatizar espacios, promover la relajación y acompañar prácticas espirituales.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 0,
        },
        {
            name: "Esencias",
            handle: "esencias",
            description:
                "Esencias aromáticas para uso ambiental, decorativo y de bienestar.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 1,
        },
        {
            name: "Sahumerios y Resinas Naturales",
            handle: "sahumerios-y-resinas-naturales",
            description:
                "Productos naturales utilizados para aromatizar espacios y acompañar procesos de armonización, limpieza energética y bienestar ambiental.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 2,
        },
        {
            name: "Lociones",
            handle: "lociones",
            description:
                "Lociones aromáticas y espirituales utilizadas para ambientación, bienestar y prácticas tradicionales.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 3,
        },
        {
            name: "Velas Aromáticas",
            handle: "velas-aromaticas",
            description:
                "Velas elaboradas con fragancias que ayudan a crear ambientes cálidos, relajantes y agradables.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 4,
        },
        {
            name: "Aromatizantes",
            handle: "aromatizantes",
            description:
                "Productos diseñados para perfumar y refrescar diferentes espacios del hogar o trabajo.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 5,
        },
        {
            name: "Accesorios para Aromas",
            handle: "accesorios-para-aromas",
            description:
                "Accesorios para el uso, exhibición y almacenamiento de inciensos, esencias y productos aromáticos.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 6,
        },
    ]
}

function getEsotericSubCategories(parentId: string) {
    return [
        {
            name: "Amuletos y Protección",
            handle: "amuletos-y-proteccion",
            description:
                "Amuletos, talismanes y artículos tradicionalmente asociados con la protección, el bienestar espiritual y las energías positivas.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 0,
        },
        {
            name: "Rituales y Limpieza Energética",
            handle: "rituales-y-limpieza-energetica",
            description:
                "Productos utilizados en rituales, armonización de espacios y prácticas tradicionales de limpieza energética.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 1,
        },
        {
            name: "Cuarzos y Energía",
            handle: "cuarzos-y-energia",
            description:
                "Cuarzos, minerales y artículos relacionados con la energía, la armonización y el equilibrio espiritual.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 2,
        },
        {
            name: "Tarot y Consulta Espiritual",
            handle: "tarot-y-consulta-espiritual",
            description:
                "Tarot, oráculos y herramientas utilizadas para la consulta espiritual, la reflexión y el crecimiento personal.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 3,
        },
        {
            name: "Decoración Espiritual y Armonización",
            handle: "decoracion-espiritual-y-armonizacion",
            description:
                "Figuras, elementos decorativos y artículos diseñados para crear espacios de armonía, inspiración y bienestar espiritual.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 4,
        },
    ]
}

function getCatholicSubCategories(parentId: string) {
    return [
        {
            name: "Imágenes y Santos",
            handle: "imagenes-y-santos",
            description:
                "Imágenes, figuras y representaciones religiosas para la devoción, la oración y el acompañamiento espiritual.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 0,
        },
        {
            name: "Rosarios y Devocionales",
            handle: "rosarios-y-devocionales",
            description:
                "Rosarios, escapularios y artículos devocionales para acompañar la fe y las prácticas de oración.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 1,
        },
        {
            name: "Medallas y Protección",
            handle: "medallas-y-proteccion",
            description:
                "Medallas, dijes y artículos religiosos asociados con la protección, la fe y la devoción personal.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 2,
        },
        {
            name: "Velones y Velas Religiosas",
            handle: "velones-y-velas-religiosas",
            description:
                "Velones y velas religiosas utilizados en oración, agradecimiento, petición y prácticas devocionales.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 3,
        },
        {
            name: "Cuadros y Decoración Religiosa",
            handle: "cuadros-y-decoracion-religiosa",
            description:
                "Cuadros, placas y elementos decorativos religiosos para espacios de oración, hogar y protección espiritual.",
            parent_category_id: parentId,
            is_active: true,
            is_internal: false,
            rank: 4,
        },
    ]
}