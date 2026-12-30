/**
 * Products Template
 */
import Debug from 'debug'
import { Request, Response } from 'express'
import prisma from '../prisma'

// Create a new debug instance
const debug = Debug('prisma-bortakvall:product_controller')

/**
 * Get all products
 */
export const index = async (req: Request, res: Response) => {
	try {
		const products = await prisma.product.findMany()

		res.send({
			status: "success",
			data: products,
		})

	} catch (err) {
		console.log("Error thrown when finding products with id %o: %o", err)
		res.status(500).send({ status: "error", message: "Something went wrong" })
	}
}

/**
 * Get a single product
 */
export const show = async (req: Request, res: Response) => {
    const productId = Number(req.params.productId)
	try{
		const product = await prisma.product.findUniqueOrThrow({
			where: {
                
				id: productId,
			}
			
	
		})
		res.send({
			status: "success",
			data: product,
		})
	}catch (err){
        debug("Error thrown when finding product with id %o: %o", req.params.productId, err)
	 	console.error(err)
	 	res.status(404).send({
		error: "Not found."
	 	})
	}
}
