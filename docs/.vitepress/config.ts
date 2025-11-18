import { defineConfig } from 'vitepress'

// https://vitepress.vuejs.org/config/app-configs
export default defineConfig({
	title: 'Buiing',        // 网站标题
	siteTitle: 'XXX',
	logo: '',
	themeConfig: {

		nav: [                 // 顶部导航（可选）
		    { text: '指南', link: '/guide' },
		    { text: '关于', link: '/about' }
		  ],
		socialLinks: [
		  { icon: 'github', link: 'https://github.com/jqbmaster' }
		],

		sidebar: [             // 自动生成侧边栏
		  {
		    text: '指南',
		    items: [
		      { text: '快速开始', link: '/guide' },
		      { text: '关于我', link: '/about' }
		    ]
		  }
		],

		socialLinks: [
	      { icon: 'github', link: 'https://github.com/jqbmaster' }
	    ]

	}
})
