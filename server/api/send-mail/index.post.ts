import nodemailer from 'nodemailer'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  // 配置邮件发送器
  const transporter = nodemailer.createTransport({
    service: '163', // 或其他邮件服务
    auth: {
      user: body.receive_email,
      pass: body.pass
    }
  })

  // 发送邮件
  await transporter.sendMail({
    from: `"网站表单" <${body.receive_email}>`,
    to: body.receive_email,
    subject: `新留言来自: ${body.name}`,
    text: `
      姓名: ${body.name}
      邮箱: ${body.email}
      内容: ${body.content}
    `
  })

  return { success: true }
})