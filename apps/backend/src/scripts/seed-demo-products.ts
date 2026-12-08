import { createProductsWorkflow } from "@medusajs/medusa/core-flows"
import { ExecArgs } from "@medusajs/framework/types"

export async function seedDemoProducts({ container }: ExecArgs) {
  await createProductsWorkflow(container).run({
    input: {
      products: [
        {
          title: "Christmas Deer and Snowman Wrapping Paper",
          handle: "christmas-deer-and-snowman-wrapping-paper",
          description: "Wrap holiday surprises in a little woodland magic. This satin-finish wrapping paper features bright, detailed scenes of gentle deer, snowy evergreens, holly berries, ornaments, stars, and a cheerful snowman against a rich forest-green background. Made with sustainably sourced, recyclable paper. 95gsm fine art paper, satin finish, full-color one side, sizes 20 x 28 in or 30 x 36 in.",
          status: "published",
          options: [{ title: "Size", values: ["20 x 28 in", "30 x 36 in"] }],
          variants: [
            {
              title: "20 x 28 in",
              sku: "WRAP-CHRISTMAS-DEER-20x28",
              prices: [{ amount: 999, currency_code: "usd" }],
              options: { Size: "20 x 28 in" },
            },
            {
              title: "30 x 36 in",
              sku: "WRAP-CHRISTMAS-DEER-30x36",
              prices: [{ amount: 999, currency_code: "usd" }],
              options: { Size: "30 x 36 in" },
            },
          ],
        },
      ],
    },
  })
}
